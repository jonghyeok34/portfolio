const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
const status = document.querySelector('#filter-status');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    let count = 0;
    projects.forEach((project) => {
      project.hidden = category !== 'all' && project.dataset.category !== category;
      if (!project.hidden) count += 1;
    });
    if (document.documentElement.lang === 'en') {
      const label = category === 'all' ? `all ${count}` : `${count} ${category}`;
      status.textContent = `Showing ${label} project${count === 1 ? '' : 's'}`;
    } else {
      const label = category === 'all' ? '전체' : category === 'web' ? '웹 개발' : '영상 자동화';
      status.textContent = `${label} 작업물 ${count}개`;
    }
  });
});
