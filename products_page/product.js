const setLoading = (value) => {
  let isLoading = value;

  const loader = document.getElementById("loader");

  if (isLoading) {
    loader.classList.remove("hidden");
  } else {
    loader.classList.add("hidden");
  }
};

async function getAllData() {
  const url = "https://fakestoreapi.com/products";
  const response = await fetch(url);

  if (!response.ok) {
    console.log("Not responding");
  }

  const data = await response.json();
  showData(data);
}

const showData = (datas) => {
  try {
    setLoading(true);

    const containeBox = document.getElementById("containerBox");
    containeBox.innerHTML = "";

    datas.map((data) => {
      const card = document.createElement("div");
      card.innerHTML = `
        <div class="border border-gray-200 p-6 flex flex-col h-full">
            <img
                class="p-2 bg-gray-200 mx-auto h-40 object-contain"
                src="${data.image}"
                alt="${data.title}"
            />
            <div class="p-3 flex flex-col flex-grow">
                
                <div class="flex items-center justify-between my-2">
                <p class="bg-purple-100 rounded-md px-3 py-1 font-bold text-purple-500">
                    ${data.category}
                </p>
                <p>
                    <i class="fa-solid fa-star text-yellow-500"></i>
                    ${data.rating.rate} (${data.rating.count})
                </p>
                </div>

                <h3 class="font-bold line-clamp-2 min-h-[48px]">
                ${data.title}
                </h3>

                <h3 class="font-bold text-xl mt-1">$${data.price}</h3>

                <div class="flex gap-4 mt-auto pt-4">
                <button
                    class="flex flex-1 border border-gray-200 rounded-md py-2 justify-center items-center gap-2"
                >
                    <i class="fa-regular fa-eye"></i><span>Details</span>
                </button>

                <button
                    class="flex flex-1 primary-color-bg rounded-md text-white py-2 justify-center items-center gap-2"
                >
                    <i class="fa-solid fa-cart-plus"></i><span>Add</span>
                </button>
                </div>

            </div>
        </div>

        `;

      containeBox.append(card);
    });
  } catch (e) {
    console.log("error", +e);
  } finally {
    setLoading(false);
  }
};
// ......................................

const getAllCategoryName = async () => {
  const url = "https://fakestoreapi.com/products/categories";

  const response = await fetch(url);

  if (!response.ok) {
    console.log("Problem");
  }

  const data = await response.json();

  displayCategoryName(data);
};

const displayWithCategory = async (category) => {
  const url = `https://fakestoreapi.com/products/category/${category}`;

  const containeBox = document.getElementById("containerBox");
  containeBox.innerHTML = "";

  const res = await fetch(url);
  const datas = await res.json();
  // console.log(category)
  //   console.log(id)

  if (category === "all") {
    getAllData();
    // getAllData();
    // console.log(category);
  } else {
    showData(datas);
  }

  //   datas.map((data) => {
  //     const card = document.createElement("div");
  //     card.innerHTML = `
  //         <div class="border border-gray-200 p-6 flex flex-col h-full">
  //             <img
  //                 class="p-2 bg-gray-200 mx-auto h-40 object-contain"
  //                 src="${data.image}"
  //                 alt="${data.title}"
  //             />
  //             <div class="p-3 flex flex-col flex-grow">

  //                 <div class="flex items-center justify-between my-2">
  //                 <p class="bg-purple-100 rounded-md px-3 py-1 font-bold text-purple-500">
  //                     ${data.category}
  //                 </p>
  //                 <p>
  //                     <i class="fa-solid fa-star text-yellow-500"></i>
  //                     ${data.rating.rate} (${data.rating.count})
  //                 </p>
  //                 </div>

  //                 <h3 class="font-bold line-clamp-2 min-h-[48px]">
  //                 ${data.title}
  //                 </h3>

  //                 <h3 class="font-bold text-xl mt-1">$${data.price}</h3>

  //                 <div class="flex gap-4 mt-auto pt-4">
  //                 <button
  //                     class="flex flex-1 border border-gray-200 rounded-md py-2 justify-center items-center gap-2"
  //                 >
  //                     <i class="fa-regular fa-eye"></i><span>Details</span>
  //                 </button>

  //                 <button
  //                     class="flex flex-1 primary-color-bg rounded-md text-white py-2 justify-center items-center gap-2"
  //                 >
  //                     <i class="fa-solid fa-cart-plus"></i><span>Add</span>
  //                 </button>
  //                 </div>

  //             </div>
  //         </div>

  //         `;

  //     containeBox.append(card);
  //   });
};

const removeActive = () => {
  const allBTN = document.querySelectorAll(".list-btn");
  allBTN.forEach((btn) => btn.classList.remove("bg-blue-500", "text-white"));
};

const displayCategoryName = (p) => {
  const datas = ["all", ...p];
  const categoryListContainer = document.getElementById("clist");

  datas.forEach((data) => {
    const btn = document.createElement("button");

    const id = (btn.id = `cName${data}`);
    btn.textContent = data;
    btn.className = "list-btn py-2 px-3 rounded-xl border border-blue-500";

    btn.addEventListener("click", () => {
      removeActive();

      const clickCName = document.getElementById(id);
      clickCName.classList.add("bg-blue-500", "text-white");
      
      displayWithCategory(data);
    });

    categoryListContainer.append(btn);
  });
};

getAllData();

getAllCategoryName();
