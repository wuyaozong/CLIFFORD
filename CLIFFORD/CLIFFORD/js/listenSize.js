// 防抖函数实现
function debounce(fn, delay) {
  let timer = null;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  }
}

// 判断当前是为移动端或者pc端
function showPcOrMobile(){
  if (/Android|webOS|iPhone|iPod|BlackBerry/i.test(navigator.userAgent)) { // 判断当前访客是否是移动端
    if (!window.location.href.includes('mobile.html')) {
      window.location.href = "/mobile.html";
    }
  }else {
    if (!window.location.href.includes('index.html')) {
      window.location.href = "/index.html";
    }
  }
}

window.addEventListener('resize', debounce(showPcOrMobile, 300)); // 300ms内只会执行一次

showPcOrMobile();
