function addProduct(){

    let name =
    document.getElementById("name").value;

    let price =
    document.getElementById("price").value;

    let imageFile =
    document.getElementById("image").files[0];

    let videoFile =
    document.getElementById("video").files[0];

    let imageReader = new FileReader();

    imageReader.onload = function(){

        let imageData = imageReader.result;

        let videoReader = new FileReader();

        videoReader.onload = function(){

            let videoData = videoReader.result;

            let products =
            JSON.parse(
            localStorage.getItem("products"))
            || [];

            products.push({
                name:name,
                price:price,
                image:imageData,
                video:videoData
            });

            localStorage.setItem(
            "products",
            JSON.stringify(products)
            );

            alert("Product Added");
        }

        if(videoFile){
            videoReader.readAsDataURL(videoFile);
        }else{
            videoReader.onload();
        }
    }

    if(imageFile){
        imageReader.readAsDataURL(imageFile);
    }else{
        imageReader.onload();
    }
}