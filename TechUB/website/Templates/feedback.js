const namep = document.getElementById('namep');
const ratingp = document.getElementById('ratingp');
const feedbackform = document.getElementById('feedbackform');
const done =document.getElementById('done');
const ratingoptions = document.querySelectorAll('.ratingbtn');
const clear = document.getElementById('clear');
const submition = document.getElementById('submition');

let selectedrating = null;

namep.innerHTML = " ";

ratingoptions.forEach(option => {
    option.addEventListener('click',() => {
        ratingoptions.forEach(option => {option.classList.remove('selectedratingbtn')})
        option.classList.add('selectedratingbtn');
        selectedrating = option.value;
    })
    
});

clear.addEventListener('click',() => {
    ratingoptions.forEach(option => {option.classList.remove('selectedratingbtn')});
    selectedrating = null;
    namep.innerHTML = "";
    ratingp.innerHTML =  "";
})



done.addEventListener('click',() => {
    var name = document.getElementById('name').value;
    namep.innerHTML = "";
    ratingp.innerHTML =  "";
    if(name==""){
        namep.innerHTML = 'Name cannot be blank';
    }else if(selectedrating==null){
        ratingp.innerHTML = 'Give us a rating';
    }else{
        const submitbtn = document.createElement('button');
        submitbtn.type = 'submit';
        submitbtn.textContent = `Submit`;
        submitbtn.className = 'feedbackbtn';
        submition.innerHTML = "";
        submition.appendChild(submitbtn);

        submitbtn.addEventListener('click',() => {
            alert('Thank you '+name+' for your feedback!'+selectedrating);
        });
    }

    
    
});

