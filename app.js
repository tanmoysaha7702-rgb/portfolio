const hamb = document.querySelector('#header .nav-bar .nav-list .hamb');
const mobile_menu = document.querySelector('#header .nav-bar .nav-list ul');
const menu_item = document.querySelectorAll('#header .nav-bar .nav-list ul li a');


hamb.addEventListener('click', () => {
    hamb.classList.toggle('active');
    mobile_menu.classList.toggle('active');
});
menu_item.forEach((item) => {
    item.addEventListener('click', () => {
        hamb.classList.remove('active');
        mobile_menu.classList.remove('active');
    });
});

document.addEventListener('scroll' ,()=>{
    var scroll_position = window.scrollY;
    if(scroll_position > 150){
        header.style.backgroundColor = '#29323c'
    }else{
        header.style.backgroundColor = 'transparent'
    }
})