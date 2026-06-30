function searchGoogle(){

    let text = document.getElementById("searchBox").value;

    if(text==""){

        alert("Please enter something!");

        return;

    }

    window.open(
        "https://www.google.com/search?q="+text,
        "_blank"
    );

}

function clearText(){

    document.getElementById("searchBox").value="";

}