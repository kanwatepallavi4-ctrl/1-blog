let blogArr = [
 
                   {
                        title:'Async JS using Promise',
                        content:"A Promise in JavaScript is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value. " 
                   } ,
                    
                   {
                      title:"Async JS using Async and Await ",
                      content:'A Promise in JavaScript is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value. '
                   } , 

                   {
                     title:'Async JS using modulation',
                     content:'A Promise in JavaScript is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value. '
                   }

              ]

const blogForm =document.getElementById('blogForm');
const blogContainer =document.getElementById('blogContainer');
const titleControl =document.getElementById('title');
const contentControl =document.getElementById('content');


function createBlog(blog){
    setTimeout(() => {
        let success = Math.random() > .5
        if(success){
            let res = 'Blog created successfully'
            blogArr.push(blog);
            fetchBlog()
        }else{
            let err = 'Blog Created failed'
            console.log(err)
        }
    }, 500);
}

function fetchBlog(){
    setTimeout(() => {
        let success = Math.random() > .5
        if(success){
            let res = 'Blog fetch successfully...!'
            console.log(res)
            let data = blogArr
            createCard(data)
        }else{
            let err = 'Blog fetch failed...!'
            console.log(err)
        }
    });
}

function createCard(arr){
    let res = ' ' ;
    arr.forEach(ele => {
        res += `<div class=col-md-6>
            <div class="card">
                 <div class=card-body>
                    <div class="card-header">
                        ${ele.Title}
                        </div>
                     <div class="card-body">
                        ${ele.Content}
                    </div>
                </div>
            </div>
        </div>`
    });
    blogContainer.innerHTML =res;
    blogForm.reset();

}

function onBlogHandler(eve){
    eve.preventDefault();

    let blogObj = {
        title: titleControl.value,
        content: contentControl.value
    }

    createBlog(blogObj)
}

blogForm.addEventListener('submit', onBlogHandler)

