let counter = 0;
let currentSize = 1.4;
let hasBorder = false;
const colors = ['#8b7235', '#c9a84c', '#6b5a2e', '#a08840', '#d4b65a'];
let colorIndex = 0;

document.addEventListener('DOMContentLoaded', function () {
    setupModuleToggles();
    setupLessonLinks();
    setupSidebarToggle();
});

function setupModuleToggles() {
    document.querySelectorAll('.module-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var lessons = this.nextElementSibling;
            var isOpen = lessons.classList.contains('open');

            if (isOpen) {
                lessons.classList.remove('open');
                this.classList.remove('active');
            } else {
                lessons.classList.add('open');
                this.classList.add('active');
            }
        });
    });
}

function setupLessonLinks() {
    document.querySelectorAll('.lesson-link').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            var pageId = this.getAttribute('data-page');

            document.querySelectorAll('.lesson-link').forEach(function (l) {
                l.classList.remove('active');
            });
            this.classList.add('active');

            document.querySelectorAll('.page').forEach(function (p) {
                p.classList.remove('active');
            });

            var target = document.getElementById(pageId);
            if (target) {
                target.classList.add('active');
            }

            var sidebar = document.getElementById('sidebar');
            if (sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

function setupSidebarToggle() {
    var toggle = document.getElementById('sidebar-toggle');
    var sidebar = document.getElementById('sidebar');

    toggle.addEventListener('click', function () {
        sidebar.classList.toggle('open');
    });
}

function changeColor() {
    var demoBox = document.getElementById('css-demo-box');
    colorIndex = (colorIndex + 1) % colors.length;
    demoBox.style.backgroundColor = colors[colorIndex];
}

function changeSize() {
    var demoBox = document.getElementById('css-demo-box');
    currentSize = currentSize === 1.4 ? 2.2 : 1.4;
    demoBox.style.fontSize = currentSize + 'rem';
}

function addBorder() {
    var demoBox = document.getElementById('css-demo-box');
    hasBorder = !hasBorder;
    demoBox.style.border = hasBorder ? '2px solid #c9a84c' : 'none';
}

function incrementCounter() {
    counter++;
    updateCounterDisplay();
}

function decrementCounter() {
    counter--;
    updateCounterDisplay();
}

function resetCounter() {
    counter = 0;
    updateCounterDisplay();
}

function updateCounterDisplay() {
    var el = document.getElementById('counter');
    el.textContent = counter;
    el.style.transform = 'scale(1.15)';
    setTimeout(function () {
        el.style.transform = 'scale(1)';
    }, 200);
}

function makeUppercase() {
    var input = document.getElementById('user-input');
    document.getElementById('output-text').textContent = input.value.toUpperCase();
}

function makeLowercase() {
    var input = document.getElementById('user-input');
    document.getElementById('output-text').textContent = input.value.toLowerCase();
}

function reverseText() {
    var input = document.getElementById('user-input');
    document.getElementById('output-text').textContent = input.value.split('').reverse().join('');
}

function updateColors() {
    var bg = document.getElementById('bg-color').value;
    var text = document.getElementById('text-color').value;
    var display = document.getElementById('color-display');
    display.style.backgroundColor = bg;
    display.style.color = text;
}
