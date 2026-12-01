    // # Repère la fenêtre d’agrandissement et son image.
    const lightbox = document.getElementById('lightbox');
    const imageAgrandie = document.getElementById('image-agrandie');
    // # Ouvre la photo choisie au clic ou avec la touche Entrée.
    document.querySelectorAll('.image-galerie').forEach((image) => {
      image.addEventListener('click', () => { imageAgrandie.src = image.src; imageAgrandie.alt = image.alt; lightbox.classList.add('ouverte'); lightbox.setAttribute('aria-hidden', 'false'); });
      image.addEventListener('keydown', (event) => { if (event.key === 'Enter') image.click(); });
    });
    // # Ferme la fenêtre avec le bouton, un clic sur le fond ou la touche Échap.
    function fermerImage() { lightbox.classList.remove('ouverte'); lightbox.setAttribute('aria-hidden', 'true'); imageAgrandie.src = ''; }
    document.getElementById('fermer-lightbox').addEventListener('click', fermerImage);
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) fermerImage(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') fermerImage(); });
