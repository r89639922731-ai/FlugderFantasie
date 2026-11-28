(function () {
    'use strict';

    var MAIL = 'flugderfantasie@gmail.com';
    var modal = document.getElementById('bookingModal');
    var form = document.getElementById('bookingForm');
    var pageParts = document.querySelectorAll('header, main, footer');
    var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])';
    var lastFocus = null;

    function setInert(value) {
        pageParts.forEach(function (el) { el.inert = value; });
    }

    function openModal() {
        lastFocus = document.activeElement;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        setInert(true);
        document.getElementById('senderName').focus();
    }

    function closeModal(restoreFocus) {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        setInert(false);
        if (restoreFocus !== false && lastFocus && lastFocus.focus) {
            lastFocus.focus();
        }
    }

    document.querySelectorAll('[data-open-modal]').forEach(function (el) {
        el.addEventListener('click', openModal);
    });

    document.querySelectorAll('[data-close-modal]').forEach(function (el) {
        el.addEventListener('click', function () { closeModal(true); });
    });

    // Link zur Datenschutzerklärung: Modal schließen, ohne den Fokus zurückzusetzen (sonst springt die Seite zurück)
    document.querySelectorAll('[data-close-modal-link]').forEach(function (el) {
        el.addEventListener('click', function () { closeModal(false); });
    });

    modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal(true);
    });

    document.addEventListener('keydown', function (e) {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') {
            closeModal(true);
            return;
        }
        if (e.key === 'Tab') {
            var items = modal.querySelectorAll(FOCUSABLE);
            if (!items.length) return;
            var first = items[0];
            var last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var consent = document.getElementById('privacyConsent');
        if (!consent.checked) {
            consent.focus();
            return;
        }
        var oneLine = function (s) { return s.replace(/[\r\n]+/g, ' ').trim(); };
        var name = oneLine(document.getElementById('senderName').value);
        var contact = oneLine(document.getElementById('senderContact').value);
        var message = document.getElementById('senderMessage').value.trim();

        var subject = encodeURIComponent('Termin- und Kontaktanfrage – ' + name);
        var body = encodeURIComponent(
            'Guten Tag,\n\n' +
            'Name: ' + name + '\n' +
            'Rückruf / Kontakt: ' + contact + '\n' +
            'Datenschutzhinweis: Akzeptiert\n\n' +
            'Anliegen:\n' + message + '\n\n' +
            'Mit freundlichen Grüßen\n' + name
        );

        closeModal(false);
        window.location.href = 'mailto:' + MAIL + '?subject=' + subject + '&body=' + body;
    });

    // Fehlende Logo-Bilder ausblenden (ersetzt das frühere onerror-Attribut)
    document.querySelectorAll('img[data-hide-on-error]').forEach(function (img) {
        var hide = function () { img.classList.add('hidden'); };
        img.addEventListener('error', hide);
        if (img.complete && img.naturalWidth === 0) hide();
    });
})();
