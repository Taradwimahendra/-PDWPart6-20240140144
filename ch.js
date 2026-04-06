document.addEventListener('DOMContentLoaded', () => {
    // 1. Animasi saat scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));

    // 2. Fungsi Tombol Gallery
    const galleryBtn = document.getElementById('showGalleryBtn');
    const photoGrid = document.getElementById('photoGrid');

    galleryBtn.addEventListener('click', () => {
        if (photoGrid.classList.contains('hidden')) {
            photoGrid.classList.remove('hidden');
            galleryBtn.innerText = "HIDE VISUAL GALLERY";
            
            // Scroll halus ke galeri
            setTimeout(() => {
                photoGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        } else {
            photoGrid.classList.add('hidden');
            galleryBtn.innerText = "SHOW VISUAL GALLERY";
        }
    });
});