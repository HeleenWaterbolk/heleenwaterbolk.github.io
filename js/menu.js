
<!--

/**
 * resize.js 0.3 970811
 * by gary smith
 * js component for "reloading page onResize"
 */

/* -------------------- This is to reload the page on resize if NN ------------------*/


/*
var NS4 = false
function handleResize() { window.location.reload(); }
function initNS4() { setTimeout("window.onresize=handleResize",1000); }
if (navigator.appName != "Microsoft Internet Explorer"&&parseInt(navigator.appVersion)>=4)  {
        NS4 = true
}
*/

function handleResize() { window.location.reload(); }
setTimeout("window.onresize=handleResize",1000); 

// HIDE AND SHOW

var active = '';
var ns4 = (document.layers)? true:false
var ie4 = (document.all)? true:false

// Show/Hide functions for non-pointer layer/objects
function show(id) {

        if (ns4) document.layers[id].visibility = "show"
        else if (ie4) document.all[id].style.visibility = "visible"
		
}

function hide(id) {
	
        if (ns4) document.layers[id].visibility = "hide"
        else if (ie4) document.all[id].style.visibility = "hidden"

		
}



// MOUSE MOVE

var ns = (document.layers)? true:false
var ie = (document.all)? true:false

function init() {

    mysitemap = new DynLayer("sitemap");
    mysitemap.slideInit()
   
}


// ROLLOVER
function preload(imgObj,imgSrc) {
        if (document.images) {
                eval(imgObj+' = new Image()')
                eval(imgObj+'.src = "'+imgSrc+'"')
        }
}
function changeImage(layer,imgName,imgObj) {
        if (document.images) {
                if (document.layers && layer!=null) eval('document.'+layer+'.document.images["'+imgName+'"].src = '+imgObj+'.src')
                else document.images[imgName].src = eval(imgObj+".src")
        }
}

// TOP NAV
preload('topnav_1a','../images/about.gif')
preload('topnav_1b','../images/about-over.gif')






//-->
