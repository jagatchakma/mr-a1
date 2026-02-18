console.log("js is ready for use")

const mainUrl = '';

function getAllProduct() async{
   const res = await fetch(mainUrl)
    const data = res.json()
    
    return data;
}

export const getAllProduct;

