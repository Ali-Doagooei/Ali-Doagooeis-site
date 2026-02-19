  function myFunctionreverse(){
    document.getElementById("navbar").style.backgroundColor = '#A46E6E';
    document.getElementById("navbar-name").style.backgroundColor = '#8c4f4f';

  }
  function myFunction() {
    document.getElementById("navbar").style.backgroundColor = '#FFC1C1';
    document.getElementById("navbar-name").style.backgroundColor = '#A46E6E';
    document.getElementById("nav-item-1").style.backgroundColor = '#A46E6E';
    document.getElementById("nav-item-2").style.backgroundColor = '#A46E6E';
    document.getElementById("nav-item-3").style.backgroundColor = '#A46E6E';
    document.getElementById("nav-item-2").style.marginLeft = '0.35rem';
    document.getElementById("nav-item-3").style.marginLeft = '0.35rem';
  }

  function imgleft(){
    document.getElementById("projects-text").innerHTML = 'this is a personal website which can be done easily oh that is right someone who is not a very fine lorem ipsum no this is not true this is a personal website which can be done easily oh that is right someone who is not a very fine';
  }

  function imgleftreverse(){
    document.getElementById("projects-text").innerHTML = 'these are a few of my projects hi yes no it is not a very clear idea but as we know this is not incredibly fun but you can see what they mean  these are a few of my projects not we know this is not incredibly fun but you can see what they mean';
  }

  function imgright(){
    document.getElementById("projects-text").innerHTML = 'this is a personal website which can be done easily oh that is right someone who is not a very fine lorem ipsum no this is not true this is a personal website which can be done easily oh that is right someone who is not a very fine';
  }

  function imgrightreverse(){
    document.getElementById("projects-text").innerHTML = 'these are a few of my projects hi yes no it is not a very clear idea but as we know this is not incredibly fun but you can see what they mean  these are a few of my projects not we know this is not incredibly fun but you can see what they mean';
  }

document.getElementById("navbar-name").addEventListener("mouseover", myFunction);

document.getElementById("navbar-name").addEventListener("mouseout", myFunctionreverse);

document.getElementById("project-1").addEventListener("mouseover", imgleft);

document.getElementById("project-1").addEventListener("mouseout", imgleftreverse);

document.getElementById("project-2").addEventListener("mouseover", imgright);

document.getElementById("project-2").addEventListener("mouseout", imgrightreverse);