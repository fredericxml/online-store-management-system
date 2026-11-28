/* Static browser adapter for the original CodeIgniter views. No server/API. */
'use strict';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $app = document.getElementById('app');
const routes = {
    '': ['home/index', 'fdavidsen'], contact: ['contact/index', 'Contact'], login: ['login/index', 'Log In'],
    manage: ['manage/product/new_product', 'New Product'],
    'manage/editAllProducts': ['manage/product/edit_all_products', 'Edit Products'],
    'manage/editProduct': ['manage/product/edit_product', ''],
    'manage/editProductLibrary': ['manage/product/edit_product_library', ''],
    'manage/editContact': ['manage/contact/edit_contact', 'Edit Contact'],
    'manage/editProfile': ['manage/profile/edit_profile', ''],
    'manage/changePassword': ['manage/profile/change_password', ''],
    'manage/viewAllAdmins': ['manage/admin/view_all_admins', 'View Admins'],
    'manage/viewAdmin': ['manage/admin/view_admin', ''],
    'manage/newAdmin': ['manage/admin/new_admin', 'New Admin'],
    'manage/deleteAccount': ['manage/account/delete_account', '']
};
let state, db, sessionId = null, activeProduct = null, status = '', errors = {}, busy = false, currentRoute = '', currentKey = '', currentId = null;
const urls = new Map();
const DB_NAME = 'online-store-management-demo-v1';
function storageGet(store, key) { try {
    return store.getItem(key);
}
catch {
    return null;
} }
function storageSet(store, key, value) { try {
    value == null ? store.removeItem(key) : store.setItem(key, String(value));
}
catch { } }
const SESSION = DB_NAME + '-session';
// Keep previously saved demo records compatible with the optimized assets.
const legacyAssets = {
    "5f6360ff347c5.jpg": "5f6360ff347c5.webp",
    "no_image_available.jpg": "no_image_available.webp",
    "female.png": "female.webp",
    "male.png": "male.webp",
    "5f636debd28f0.jpg": "5f636debd28f0.webp",
    "5f636debd28f01.jpg": "5f636debd28f01.webp"
};
function migrateAssetNames() {
    let changed = false;
    const migrate = (record, key) => {
        const name = record[key];
        if (Object.hasOwn(legacyAssets, name) && !state.blobs[name]) {
            record[key] = legacyAssets[name];
            changed = true;
        }
    };
    migrate(state.contact, 'picture');
    state.admins.forEach(admin => migrate(admin, 'picture'));
    state.media.forEach(media => migrate(media, 'file_name'));
    return changed;
}
const digest = async (text) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))), b => b.toString(16).padStart(2, '0')).join('');
function openDB() { return new Promise((resolve, reject) => { const req = indexedDB.open(DB_NAME, 1); req.onupgradeneeded = () => req.result.createObjectStore('demo'); req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); }); }
function readState() { return new Promise((resolve, reject) => { const req = db.transaction('demo').objectStore('demo').get('state'); req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); }); }
async function save() { if (!db)
    return; try {
    await new Promise((resolve, reject) => { const tx = db.transaction('demo', 'readwrite'); tx.objectStore('demo').put(state, 'state'); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error); });
}
catch {
    status = 'Changes are available in this tab, but browser storage could not be saved.';
} }
const adminNow = () => state.admins.find(a => a.id === sessionId);
const productBy = id => state.products.find(p => p.id === Number(id));
const library = id => state.media.filter(m => m.product_id === Number(id)).sort((a, b) => a.id - b.id);
const nextId = records => Math.max(0, ...records.map(r => r.id)) + 1;
function increment(key) { const a = adminNow(); if (a)
    a[key]++; }
function signOut() { sessionId = null; storageSet(sessionStorage, SESSION, null); storageSet(localStorage, SESSION, null); }
function go(route, message = '') { status = message; errors = {}; const hash = '#/' + route; if (location.hash === hash) {
    render();
}
else {
    location.hash = hash;
} }
function fail(message) { status = message; render(); }
function context(extra = {}) {
    const productsFirstFile = {};
    for (const p of state.products) {
        const first = library(p.id)[0];
        if (first)
            productsFirstFile[p.id] = first;
    }
    return { title: '', admin: adminNow(), loggedIn: !!adminNow(), sessionId, status: esc(status), errors, allProducts: [...state.products].sort((a, b) => b.id - a.id), productsFirstFile, product: null, productLibrary: [], contact: state.contact, allAdmins: [...state.admins], visitedAdmin: null, ...extra };
}
function fileURL(prefix, name) { if (state.blobs[name]) {
    if (!urls.has(name))
        urls.set(name, URL.createObjectURL(state.blobs[name]));
    return urls.get(name);
} return './' + prefix + '/' + encodeURIComponent(name); }
function adapt(root) {
    root.querySelectorAll('a[href^="./"]').forEach(a => { const raw = a.getAttribute('href').slice(2); if (!raw.startsWith('public/'))
        a.setAttribute('href', '#/' + raw.replace(/\/$/, '')); });
    root.querySelectorAll('img[src],video[src]').forEach(el => { const src = el.getAttribute('src'); const name = src.split('/').pop(); if (state.blobs[name])
        el.src = fileURL('', name); });
    root.querySelectorAll('img').forEach(img => { img.decoding = 'async'; });
    root.querySelectorAll('img').forEach(img => img.addEventListener('error', () => { if (!img.src.endsWith('no_image_available.webp'))
        img.src = './public/img/no_image_available.webp'; }, { once: true }));
}
function resizeSidebar() { const mobile = window.innerWidth < 768; showSidebar(!mobile); }
function showSidebar(show) { $('.sidebar-wrapper').css('margin-left', show ? '0' : '-15rem'); $('.content-wrapper').css('width', show ? 'calc(100% - 15rem)' : '100%'); }
function pauseVideos() { document.querySelectorAll('video').forEach(v => v.pause()); }
function pauseOffscreen() { document.querySelectorAll('video').forEach(v => { const r = v.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth)
    v.pause(); }); }
function toggleVisibility() { const p = $('.password'); p.attr('type', p.attr('type') === 'password' ? 'text' : 'password'); }
window.toggleVisibility = toggleVisibility;
function render() {
    pauseVideos();
    $('.modal-backdrop').remove();
    $('body').removeClass('modal-open').css('padding-right', '');
    currentRoute = location.hash.startsWith('#/') ? location.hash.slice(2).replace(/\/$/, '') : '';
    const parts = currentRoute.split('/');
    currentKey = parts[0] === 'manage' && parts.length > 1 ? parts.slice(0, 2).join('/') : parts[0];
    currentId = parts[2] === undefined ? null : Number(parts[2]);
    if (currentKey.startsWith('manage') && !adminNow()) {
        go('login');
        return;
    }
    if (currentKey === 'login' && adminNow()) {
        go('manage');
        return;
    }
    const route = routes[currentKey];
    if (!route) {
        go('');
        return;
    }
    const product = currentId === null ? null : productBy(currentId), visitedAdmin = state.admins.find(a => a.id === currentId);
    if ((currentKey === 'manage/editProduct' || currentKey === 'manage/editProductLibrary') && !product) {
        go('manage/editAllProducts', 'Product not found.');
        return;
    }
    if (currentKey === 'manage/editProductLibrary' && !library(currentId).length) {
        go('manage/editProduct/' + currentId);
        return;
    }
    if (currentKey === 'manage/viewAdmin' && !visitedAdmin) {
        go('manage/viewAllAdmins', 'Admin not found.');
        return;
    }
    const managing = currentKey.startsWith('manage');
    const title = route[1] || (product?.name) || (visitedAdmin ? visitedAdmin.name + "'s Profile" : adminNow()?.name) || 'fdavidsen';
    const ctx = context({ title, product, productLibrary: product ? library(product.id) : [], visitedAdmin });
    document.title = title;
    $app.innerHTML = views['templates/header'](ctx) + (managing ? views['templates/manage/header'](ctx) : '') + views[route[0]](ctx) + (managing ? '</div></div></div></div>' : '') + '</div>';
    adapt($app);
    $('.spinner-overlay').attr('hidden', '');
    if (managing) {
        $('#great-container').removeClass('container mt-3 mb-5');
        resizeSidebar();
        const full = ['manage/editAllProducts', 'manage/editProductLibrary', 'manage/viewAllAdmins'];
        if (full.includes(currentKey))
            $('#manage-container').removeClass('col-lg-9');
        if (currentKey === 'manage/viewAllAdmins' || currentKey === 'manage/viewAdmin')
            $('#manage-container').addClass('col');
        $('.sidebar-wrapper a').filter(function () { return this.getAttribute('href') === '#/' + currentRoute; }).parent().children().removeClass('d-none');
    }
    $('.navbar-nav a').parent().removeClass('active');
    $('.navbar-nav a').filter(function () { return this.getAttribute('href') === '#/' + (managing ? 'manage' : currentRoute); }).parent().addClass('active');
    if (currentKey === 'login') {
        const alert = $app.querySelector('.alert');
        const hint = document.createElement('div');
        hint.className = 'small mt-2';
        hint.textContent = 'Frontend demo: username admin · password smile. Use demo credentials only.';
        alert.append(hint);
    }
    $('textarea').each(function () { $(this).height(this.scrollHeight); });
    $('.content-wrapper').on('scroll', pauseOffscreen);
    $('#product-detail').on('hide.bs.modal', pauseVideos);
    $('#carouselControls').on('slid.bs.carousel', function () { $(this).find('video').each(function () { if ($(this).parent().hasClass('active'))
        this.play().catch(() => { });
    else
        this.pause(); }); });
    const focus = $app.querySelector('[autofocus]');
    if (focus)
        focus.focus({ preventScroll: true });
    status = '';
    errors = {};
}
function filterProducts() { const manage = currentKey !== '', q = $(manage ? '#manage_search' : '#search').val().toLowerCase(), order = $(manage ? '#manage_order-by' : '#order-by').val(); const allProducts = state.products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)).sort((a, b) => order === 'likes' ? b.likes - a.likes : b.id - a.id); const target = document.getElementById('products-list'); target.innerHTML = views[manage ? 'manage/product/searched_products' : 'home/searched_products'](context({ allProducts })); adapt(target); }
function filterAdmins() { const q = $('#search-admins').val().toLowerCase(); const target = document.getElementById('admins-list'); target.innerHTML = views['manage/admin/searched_admins'](context({ allAdmins: state.admins.filter(a => a.name.toLowerCase().includes(q)) })); adapt(target); }
function details(id) { pauseVideos(); const p = productBy(id); if (!p)
    return; activeProduct = p.id; const inner = $('#carouselControls .carousel-inner').empty(); library(p.id).forEach(m => { const item = $('<div>', { class: 'carousel-item' }); item.append(m.type === 'image' ? $('<img>', { src: fileURL('public/product', m.file_name), class: 'd-block w-100', alt: 'Product', decoding: 'async' }) : $('<video>', { src: fileURL('public/product', m.file_name), class: 'd-block w-100', loop: true, preload: 'none', playsinline: true })); inner.append(item); }); inner.children().first().addClass('active'); const v = inner.find('.active video')[0]; if (v) {
    v.muted = true;
    v.play().catch(() => { });
} $('#product-name').text(p.name); $('#category').text(p.category); $('#price').text(p.price + ' IDR'); $('#description').text(p.description); $('#like-counts').text(p.likes); $('.like').text(state.liked.includes(p.id) ? 'Unlike' : 'Like'); }
function fileList(fd, key, imagesOnly = false) { const files = fd.getAll(key).filter(f => f instanceof File && f.size); for (const f of files) {
    if (f.size > 40000 * 1024)
        throw Error('The file is too large.');
    if (!/\.(jpg|jpeg|gif|png|mp4|mkv|mov|avi|webm)$/i.test(f.name) || (imagesOnly && !/\.(jpg|jpeg|gif|png)$/i.test(f.name)))
        throw Error('The file type is not allowed.');
} return files; }
function storeFile(file) { const key = 'demo-upload-' + crypto.randomUUID() + '.' + file.name.split('.').pop().toLowerCase(); state.blobs[key] = file; return key; }
function deleteFile(name) { if (state.blobs[name]) {
    delete state.blobs[name];
    if (urls.has(name)) {
        URL.revokeObjectURL(urls.get(name));
        urls.delete(name);
    }
} }
function mediaType(file) { return /\.(jpg|jpeg|gif|png)$/i.test(file.name) ? 'image' : 'video'; }
function addMedia(pid, files) { for (const f of files)
    state.media.push({ id: nextId(state.media), product_id: pid, file_name: storeFile(f), type: mediaType(f) }); }
const formText = (fd, name) => String(fd.get(name) ?? '').trim();
function requireText(fd, ...names) { if (names.some(n => !formText(fd, n)))
    throw Error('Please complete the required fields.'); }
async function submit(form) {
    const fd = new FormData(form);
    const action = (form.getAttribute('action') || '').replace(/^\.\//, '').replace(/\/$/, '') || currentRoute;
    const [prefix, method, id, mid] = action.split('/');
    const a = adminNow();
    let dest = currentRoute, msg = 'Successfully updated!';
    if (action === 'login') {
        const user = state.admins.find(x => x.username === formText(fd, 'username'));
        if (!user || user.passwordHash !== await digest(String(fd.get('password') ?? '')))
            throw Error('Incorrect username or password!');
        sessionId = user.id;
        storageSet(sessionStorage, SESSION, sessionId);
        storageSet(localStorage, SESSION, fd.has('rememberMe') ? sessionId : null);
        go('manage');
        return;
    }
    if (action === 'login/logout') {
        signOut();
        go('login');
        return;
    }
    if (!a)
        throw Error('Please log in first.');
    switch (method || 'newProduct') {
        case 'newProduct': {
            requireText(fd, 'name');
            const files = fileList(fd, 'library[]');
            const p = { id: nextId(state.products), name: formText(fd, 'name'), category: formText(fd, 'category').toLowerCase(), price: formText(fd, 'price') || '-', description: formText(fd, 'description'), likes: 0 };
            state.products.push(p);
            addMedia(p.id, files);
            increment('addition');
            msg = 'Successfully created!';
            break;
        }
        case 'editProduct': {
            const p = productBy(id);
            if (!p)
                throw Error('Product not found.');
            requireText(fd, 'name');
            Object.assign(p, { name: formText(fd, 'name'), category: formText(fd, 'category').toLowerCase(), price: formText(fd, 'price') || '-', description: formText(fd, 'description') });
            increment('edit');
            break;
        }
        case 'deleteProduct': {
            const p = productBy(id);
            if (!p)
                throw Error('Product not found.');
            library(id).forEach(m => deleteFile(m.file_name));
            state.media = state.media.filter(m => m.product_id !== p.id);
            state.products = state.products.filter(x => x.id !== p.id);
            state.liked = state.liked.filter(x => x !== p.id);
            increment('deletion');
            dest = 'manage/editAllProducts';
            msg = 'Successfully deleted!';
            break;
        }
        case 'addFirstFile': {
            const pid = Number(fd.get('id')), files = fileList(fd, 'newFile');
            if (!files.length)
                throw Error('Please choose a file.');
            addMedia(pid, files);
            increment('addition');
            dest = 'manage/editProduct/' + pid;
            break;
        }
        case 'editProductLibrary': {
            const files = fileList(fd, 'library[]');
            if (!files.length)
                throw Error('Nothing was uploaded!');
            addMedia(Number(id), files);
            increment('addition');
            msg = 'Successfully uploaded!';
            break;
        }
        case 'changeLibraryFile': {
            const m = state.media.find(x => x.id === Number(fd.get('id')) && x.product_id === Number(fd.get('productId')));
            if (!m)
                throw Error('Media not found.');
            const files = fileList(fd, 'newFile' + m.id);
            if (!files.length)
                throw Error('Please choose a file.');
            deleteFile(m.file_name);
            m.file_name = storeFile(files[0]);
            m.type = mediaType(files[0]);
            increment('edit');
            dest = 'manage/editProductLibrary/' + m.product_id;
            break;
        }
        case 'deleteLibraryFile': {
            const m = library(id).find(x => x.id === Number(mid));
            if (!m)
                throw Error('Media not found.');
            deleteFile(m.file_name);
            state.media = state.media.filter(x => x.id !== m.id);
            increment('deletion');
            dest = 'manage/' + (library(id).length ? 'editProductLibrary/' : 'editProduct/') + id;
            msg = 'Successfully deleted!';
            break;
        }
        case 'editContact':
            Object.assign(state.contact, { title: formText(fd, 'title'), subtitle: formText(fd, 'subtitle'), description: formText(fd, 'description') });
            break;
        case 'editContactPicture':
        case 'editProfilePicture': {
            const files = fileList(fd, 'newPicture', true), target = method === 'editContactPicture' ? state.contact : a;
            if (files.length) {
                deleteFile(target.picture);
                target.picture = storeFile(files[0]);
            }
            dest = method === 'editContactPicture' ? 'manage/editContact' : 'manage/editProfile';
            break;
        }
        case 'editProfile':
            requireText(fd, 'name', 'username');
            if (state.admins.some(x => x.id !== a.id && x.username === formText(fd, 'username')))
                throw Error('Username is already claimed!');
            Object.assign(a, { name: formText(fd, 'name'), username: formText(fd, 'username'), description: formText(fd, 'description') });
            break;
        case 'changePassword': {
            const old = String(fd.get('oldPassword') ?? ''), pw = String(fd.get('newPassword') ?? '');
            if (pw.length < 6 || pw.length > 20)
                throw Error('New Password must be between 6 and 20 characters.');
            if (a.passwordHash !== await digest(old))
                throw Error('Incorrect password!');
            a.passwordHash = await digest(pw);
            msg = 'Successfully changed!';
            break;
        }
        case 'newAdmin': {
            requireText(fd, 'name', 'username');
            const pw = String(fd.get('password') ?? '');
            if (pw.length < 6 || pw.length > 20)
                throw Error('Password must be between 6 and 20 characters.');
            if (state.admins.some(x => x.username === formText(fd, 'username')))
                throw Error('Account creation failed, username is already claimed!');
            state.admins.push({ id: nextId(state.admins), name: formText(fd, 'name'), username: formText(fd, 'username'), passwordHash: await digest(pw), picture: fd.get('picture') === 'female.webp' ? 'female.webp' : 'male.webp', description: '', addition: 0, edit: 0, deletion: 0 });
            msg = 'Account successfully created!';
            break;
        }
        case 'deleteAccount':
            if (a.passwordHash !== await digest(String(fd.get('password') ?? '')))
                throw Error('Incorrect password!');
            deleteFile(a.picture);
            state.admins = state.admins.filter(x => x.id !== a.id);
            signOut();
            dest = 'login';
            msg = 'Account deleted. Reset site data to restore the default demo account.';
            break;
        default: throw Error('Unknown demo action.');
    }
    await save();
    go(dest, status || msg);
}
// Delegated interactions work equally on initial and search-generated views.
$app.addEventListener('submit', async (e) => {
    if (e.defaultPrevented)
        return;
    e.preventDefault();
    if (busy)
        return;
    if (e.target.tagName !== 'FORM')
        return;
    busy = true;
    try {
        await submit(e.target);
    }
    catch (err) {
        fail(err.message);
    }
    finally {
        busy = false;
    }
});
// Replace inline submit confirmation with a cancellation-aware delegated guard.
$app.addEventListener('submit', e => { if (e.target.hasAttribute('onsubmit')) {
    e.target.removeAttribute('onsubmit');
    e.target.dataset.confirm = '1';
} if (e.target.dataset.confirm === '1') {
    if (!window.confirm('Are you sure?')) {
        e.preventDefault();
        e.stopImmediatePropagation();
    }
} }, true);
$(document).on('click', '.navbar-brand', e => e.preventDefault()).on('input', '#search,#manage_search', filterProducts).on('change', '#order-by,#manage_order-by', filterProducts).on('input', '#search-admins', filterAdmins).on('click', '.see-detail', function () { details($(this).data('id')); }).on('click', '.like', async function () { const p = productBy(activeProduct); if (!p)
    return; if (state.liked.includes(p.id)) {
    state.liked = state.liked.filter(x => x !== p.id);
    p.likes = Math.max(0, p.likes - 1);
}
else {
    state.liked.push(p.id);
    p.likes++;
} $('#like-counts').text(p.likes); $(this).text(state.liked.includes(p.id) ? 'Unlike' : 'Like'); await save(); }).on('click', '#menu-toggle', () => showSidebar($('.sidebar-wrapper').css('margin-left') !== '0px')).on('click', '.sidebar-wrapper .title', function () { $(this).siblings().toggleClass('d-none'); }).on('change', '.custom-file input', function () { $(this).next('.custom-file-label').text(Array.from(this.files, f => f.name).join(', ')); }).on('input', 'textarea', function () { $(this).height(0).height(this.scrollHeight); });
window.addEventListener('resize', resizeSidebar);
window.addEventListener('scroll', pauseOffscreen);
window.addEventListener('hashchange', () => { if (state)
    render(); });
async function init() {
    try {
        db = await openDB();
        state = await readState();
    }
    catch {
        db = null;
    }
    if (new URLSearchParams(location.search).get('reset-demo') === '1') {
        if (confirm('Reset all locally stored demonstration data?')) {
            state = null;
            signOut();
        }
        history.replaceState(null, '', location.pathname + location.hash);
    }
    if (!state) {
        state = structuredClone(seed);
        state.blobs = {};
        state.liked = [];
        for (const a of state.admins) {
            a.passwordHash = await digest(a.password);
            delete a.password;
        }
        await save();
    }
    if (migrateAssetNames())
        await save();
    const saved = storageGet(sessionStorage, SESSION) || storageGet(localStorage, SESSION);
    sessionId = saved === null ? null : Number(saved);
    if (!adminNow())
        signOut();
    render();
}
init().catch(err => { $app.textContent = 'The demo could not start. Open this site over HTTPS or localhost. ' + err.message; });
