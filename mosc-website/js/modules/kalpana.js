export function initKalpana() {
  const kalpanaItems = document.querySelectorAll('.kalpana-item');

  kalpanaItems.forEach(item => {
    item.addEventListener('click', function () {
      kalpanaItems.forEach(i => i.classList.remove('active'));
      this.classList.add('active');

      document.querySelectorAll('.read-kalpana-btn').forEach(btn => {
        btn.classList.remove('active');
      });
      this.querySelector('.read-kalpana-btn')?.classList.add('active');
    });
  });
}
