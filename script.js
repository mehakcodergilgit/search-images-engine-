const accesskey = "YOUR_ACCESS_KEY_HERE";

const searchform = document.getElementById("Search_form");
const searchbox = document.getElementById("Search_box");
const searchresult = document.getElementById("search_result");
const showbnt = document.getElementById("show_more_bnt");

let keyword = "";
let page = 1;

async function searchImages() {

    keyword = searchbox.value;

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accesskey}&per_page=12`;

    const response = await fetch(url);
    const data = await response.json();

    if(page === 1){
        searchresult.innerHTML = "";
    }

    const results = data.results;

    results.forEach((result)=>{

        const image = document.createElement("img");
        image.src = result.urls.small;

        const imagelink = document.createElement("a");
        imagelink.href = result.links.html;
        imagelink.target = "_blank";

        imagelink.appendChild(image);
        searchresult.appendChild(imagelink);

    });

    showbnt.style.display = "block";

}

searchform.addEventListener("submit",(e)=>{

    e.preventDefault();

    page = 1;

    searchImages();

});

showbnt.addEventListener("click",()=>{

    page++;

    searchImages();

});