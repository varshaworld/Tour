let banner = document.getElementById('banner')
let sliderbox = document.getElementById('outerbox')
let imageList = [
    {
        iid:1,
        url:"https://www.voguetourism.com/wp-content/uploads/2023/09/Short-Trip-To-Uttrakhand_1.jpeg"
    },
    {
        iid:2,
        url:"https://images.fineartamerica.com/images/artworkimages/mediumlarge/2/nainital-uttrakhand-india-jitendra-singh-is-a-new-delhi--shimla-based-photojournalist.jpg"
    },
    {
        iid:3,
        url:"https://www.divyayatra.com/Admin/packageImages/67a19983d4b1d_UTTRA%20KHAND.png"
    }
]
banner.src = imageList[0].url
imageList.map(function(i){
    let div = document.createElement('div')
    div.setAttribute('class', 'innerbox') 
    div.innerHTML = `
    <img src = "${i.url}" onclick="changeImage('${i.url}')"/>
    `
    sliderbox.appendChild(div)
})
function changeImage(i){
    banner.src = i
}