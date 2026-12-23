/* =========================================================================
   HydroLink Hash Router & App Bootstrap (RBAC-enforced)
   Works identically on file://, Live Server, or static hosting.
   ========================================================================= */
(function () {
  'use strict';

  const S = window.HydroStore;
  const UI = window.HydroUI;
  const Pub = window.HydroPagesPublic;
  const Adm = window.HydroPagesAdmin;
  const Buy = window.HydroPagesBuyer;
  const Eng = window.HydroPagesEngineer;

  function enforceRoute(hash, user) {
    const clean = hash || '#/landing';

    // Public routes
    if (clean === '#/landing' || clean === '#/register' || clean === '#/login') {
      return clean;
    }

    // Protected routes require session
    if (!user) {
      UI.toast('Silakan masuk terlebih dahulu untuk mengakses halaman ini.', 'warning');
      return '#/login';
    }

    // Role-based access control
    if (clean.startsWith('#/admin') && user.role !== 'admin_tani') {
      UI.toast('Akses dibatasi: halaman tersebut khusus Admin Tani / Petani.', 'error');
      return S.roleHomeRoute(user.role);
    }
    if (clean.startsWith('#/engineer') && user.role !== 'engineer') {
      UI.toast('Akses dibatasi: halaman tersebut khusus Engineer / Admin Sistem.', 'error');
      return S.roleHomeRoute(user.role);
    }
    if (clean.startsWith('#/buyer') && user.role !== 'buyer') {
      UI.toast('Akses dibatasi: halaman tersebut khusus Buyer B2B.', 'error');
      return S.roleHomeRoute(user.role);
    }

    return clean;
  }

  function render() {
    S.applyTheme(S.getTheme());
    const user = S.getSession();
    const rawHash = window.location.hash || '#/landing';
    const route = enforceRoute(rawHash, user);

    if (route !== rawHash) {
      window.location.hash = route;
      return;
    }

    let pageHtml = '';
    let afterMount = () => {};

    if (route === '#/landing') {
      pageHtml = Pub.renderLanding();
    } else if (route === '#/register') {
      pageHtml = Pub.renderRegister();
      afterMount = () => Pub.bindRegister();
    } else if (route === '#/login') {
      pageHtml = Pub.renderLogin();
      afterMount = () => Pub.bindLogin();
    }
    // Admin Tani
    else if (route === '#/admin/dashboard') {
      pageHtml = Adm.renderDashboard();
      afterMount = () => Adm.bindDashboard(render);
    } else if (route === '#/admin/input-panen') {
      pageHtml = Adm.renderInputPanen();
      afterMount = () => Adm.bindInputPanen(render);
    } else if (route === '#/admin/mutu-qr') {
      pageHtml = Adm.renderMutuQR();
      afterMount = () => Adm.bindMutuQR(render);
    } else if (route === '#/admin/kontrak-pesanan') {
      pageHtml = Adm.renderKontrakPesanan();
      afterMount = () => Adm.bindKontrakPesanan(render);
    } else if (route === '#/admin/keuangan') {
      pageHtml = Adm.renderKeuangan();
      afterMount = () => Adm.bindKeuangan(render);
    }
    // Buyer
    else if (route === '#/buyer/home') {
      pageHtml = Buy.renderHome(user);
      afterMount = () => Buy.bindHome(render);
    } else if (route.startsWith('#/buyer/product/')) {
      const pid = route.replace('#/buyer/product/', '');
      pageHtml = Buy.renderProductDetail(user, pid);
      afterMount = () => Buy.bindProductDetail(user, pid);
    } else if (route === '#/buyer/orders') {
      pageHtml = Buy.renderOrders(user);
      afterMount = () => Buy.bindOrders();
    } else if (route.startsWith('#/buyer/invoice/')) {
      const oid = route.replace('#/buyer/invoice/', '');
      pageHtml = Buy.renderInvoice(oid);
      afterMount = () => Buy.bindInvoice(oid, render);
    }
    // Engineer
    else if (route === '#/engineer/dashboard') {
      pageHtml = Eng.renderDashboard();
      afterMount = () => Eng.bindDashboard();
    } else if (route === '#/engineer/monitoring') {
      pageHtml = Eng.renderMonitoring();
      afterMount = () => Eng.bindMonitoring(render);
    } else if (route === '#/engineer/analitik') {
      pageHtml = Eng.renderAnalitik();
      afterMount = () => Eng.bindAnalitik();
    } else if (route === '#/engineer/users') {
      pageHtml = Eng.renderUsers();
      afterMount = () => Eng.bindUsers(render);
    } else {
      pageHtml = Pub.renderLanding();
    }

    const app = document.getElementById('app');
    app.innerHTML = UI.renderHeader(route, user) + pageHtml + UI.renderFooter();
    UI.bindShellEvents(render);
    afterMount();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', render);
})();
