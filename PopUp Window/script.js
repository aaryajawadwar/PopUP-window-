const overlay = document.getElementById('overlay');
    const modal   = document.getElementById('modal');

    function openModal() {
      // Reset to form view
      document.getElementById('form-view').style.display = 'block';
      document.getElementById('success-view').style.display = 'none';
      overlay.classList.remove('closing');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      overlay.classList.add('closing');
      setTimeout(() => {
        overlay.classList.remove('active', 'closing');
        document.body.style.overflow = '';
      }, 320);
    }

    function handleOverlayClick(e) {
      if (e.target === overlay) closeModal();
    }

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
    });

    function submitForm() {
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!email || !message) {
        // Shake invalid fields
        [email ? null : 'email', message ? null : 'message'].forEach(id => {
          if (!id) return;
          const el = document.getElementById(id);
          el.style.borderColor = '#e87e7e';
          el.style.animation = 'shake 0.4s ease';
          setTimeout(() => { el.style.animation = ''; el.style.borderColor = ''; }, 500);
        });
        return;
      }

      document.getElementById('form-view').style.display = 'none';
      document.getElementById('success-view').style.display = 'block';
    }