console.log('SSMCTF{W3b_')

function appear_and_hide(element) {
    const currentColor = getComputedStyle(element).backgroundColor;
    element.style.backgroundColor = 
        currentColor === "rgb(255, 255, 255)" ? "black" : "white";
}

document.cookie = 'MXNfczA='

window.onload = appear_and_head()