
const header = document.createElement('header');
header.textContent = 'The Tortoise and the Hare';
header.style.backgroundColor = '#333';
header.style.color = 'white';
header.style.textAlign = 'center';
header.style.padding = '15px';
header.style.fontFamily = 'Arial, sans-serif';
header.style.position = 'fixed';
header.style.width = '100%';
header.style.top = '0';
header.style.zIndex = '1000';

document.body.prepend(header);

document.body.style.paddingTop = header.offsetHeight + 'px';
document.body.style.paddingBottom = '50px'; 