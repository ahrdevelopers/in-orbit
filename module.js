function preloader(){ 
	



rewardedtrigger();


}
function rewardedtrigger(){
	console.log("interstial preloaded Successfully");
   if (typeof sdk !== 'undefined' && sdk.showBanner !== 'undefined') {
sdk.showBanner();
}
    setTimeout(rewardedtrigger, 40000);
}
 function prepreloader(){
	setTimeout(preloader,2000);
    
}
prepreloader();


