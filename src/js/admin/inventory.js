import { PAGINATION_CONFIG } from "../configuration/pagination";
import { inventoryService } from "../services/inventoryservice";

export async function renderInventory(container){
  sessionStorage.setItem("active-tab", "inventory");
  const size = 20;
  const page = 0;
  const sortBy = "id";

  let classes = [];

  await inventoryService.getInventorySummary(
    (page == null) ? PAGINATION_CONFIG.DEFAULT_PAGE_NO : page,
    (size == null) ? PAGINATION_CONFIG.DEFUALT_PAGE_SIZE : size, 
    (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy
  )
    .then(response => {
      if(response.status === 200){
        displayInventory(response.data);
      }
    })
    .catch(error => {
      console.error("There was a problem while fetching inventory summary: " + error);
    });

  function displayInventory(inventorySummary){
    console.log(inventorySummary);
    const sectionAppRef = document.getElementById("app");
    if(sectionAppRef.children.length === 1){
      sectionAppRef.removeChild(sectionAppRef.children[0]);
    }

    let inventorySummaryContent = inventorySummary.content;
    const divIntenvorySummary = document.createElement("div");
    classes = ["flex", "flex-col", "justify-between", "p-[.6rem]", "text-primaryColor", "w-full", "h-full"];
    divIntenvorySummary.classList.add(...classes);

    if(inventorySummaryContent.length > 0){
      const tableInventorySummary = document.createElement("table");
      classes = ["w-full"];
      tableInventorySummary.classList.add(...classes);
      
      const tHead = document.createElement("thead");
      const trHeader = document.createElement("tr");
      classes = ["text-left"];
      // Food name
      const thFoodName = document.createElement("th");
      thFoodName.classList.add(...classes);
      thFoodName.textContent = "Food Name";
      trHeader.appendChild(thFoodName);
      // Product Variant Name
      const thProdVarName = document.createElement("th");
      thProdVarName.classList.add(...classes);
      thProdVarName.textContent = "Product Variant Name";
      trHeader.appendChild(thProdVarName);
      // Quantity
      const thQuantity = document.createElement("th");
      thQuantity.classList.add(...classes);
      thQuantity.textContent = "Quantity";
      trHeader.appendChild(thQuantity);
      // Created At
      const thCreatedAt = document.createElement("th");
      thCreatedAt.classList.add(...classes);
      thCreatedAt.textContent = "Created At";
      trHeader.appendChild(thCreatedAt);
      // Updated At
      const thUpdatedAt = document.createElement("th");
      thUpdatedAt.classList.add(...classes);
      thUpdatedAt.textContent = "Updated At";
      trHeader.appendChild(thUpdatedAt);
      tHead.appendChild(trHeader);
      tableInventorySummary.appendChild(tHead);

      const tBody = document.createElement("tbody");
      inventorySummaryContent.forEach(inventory => {
        const trBody = document.createElement("tr");
        // Food Name
        const tdFoodName = document.createElement("td");
        tdFoodName.textContent = inventory.foodName;
        trBody.appendChild(tdFoodName);
        // Product Variant Name
        const tdProdVarName = document.createElement("td");
        tdProdVarName.textContent = (inventory.prodVarName === null) ? "None" : inventory.prodVarName;
        trBody.appendChild(tdProdVarName);
        // Quantity
        const tdQuantity = document.createElement("td");
        tdQuantity.textContent = inventory.quantity;
        trBody.appendChild(tdQuantity);
        // Created At
        const tdCreatedAt = document.createElement("td");
        tdCreatedAt.textContent = inventory.createdAt;
        trBody.appendChild(tdCreatedAt);
        // Updated At
        const tdUpdatedAt = document.createElement("td");
        tdUpdatedAt.textContent = inventory.updatedAt;
        trBody.appendChild(tdUpdatedAt);
        tBody.appendChild(trBody);
      });
      tableInventorySummary.appendChild(tBody);
      divIntenvorySummary.appendChild(tableInventorySummary);

      const currentPageNo = inventorySummary.pageNumber;
      const totalPages = inventorySummary.totalPages;

      const divPaginationCntr = document.createElement("div");
      classes = ["self-center", "pb-[1rem]"];
      divPaginationCntr.classList.add(...classes);
      const divPaginationElement = document.createElement("div");
      classes = ["flex", "gap-[.5rem]", "cursor-pointer"];
      divPaginationElement.classList.add(...classes);

      const btnLessThan = document.createElement("button");
      classes = ["p-[.5rem]", "rounded-full", "border-1",]
      btnLessThan.classList.add(...classes);
      if(currentPageNo != 0)
        classes = ["border-dividerColor", "text-primaryColor", "cursor-pointer"];
      else{
        classes = ["border-borderColor", "text-borderColor", "cursor-not-allowed"]
        btnLessThan.disabled = true;
      }
      btnLessThan.classList.add(...classes);
      btnLessThan.textContent = "<";
      btnLessThan.type = "button";
      btnLessThan.addEventListener("click", async () => {
        const size = inventorySummary.pageSize;

        const url = new URL(window.location.href);
        url.searchParams.set("page", currentPageNo - 1);
        url.searchParams.set("size", size);
        url.searchParams.set("sort", (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy);
        window.history.pushState({}, "", url);

        await inventoryService.getInventorySummary(
          currentPageNo - 1, 
          size, 
          (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy
        )
          .then(response => {
            if(response.status === 200){
              displayInventory(response.data);
            }
          })
          .catch(error => {
            console.error("There was a problem during fetching of inventory summary: " + error);
          });
      });
      divPaginationElement.appendChild(btnLessThan);

      for(let i = 1; i <= totalPages; i++){
        const spanPaginationNumber = document.createElement("span");
        classes = ["p-[.5rem]", "rounded-full", "border-1", "border-dividerColor"];
        spanPaginationNumber.classList.add(...classes);
        spanPaginationNumber.textContent = i;
        divPaginationElement.appendChild(spanPaginationNumber);

        if(i === (currentPageNo + 1))
          classes = ["bg-primaryColor", "text-white"];
        else
          classes = ["text-primaryColor"];
        spanPaginationNumber.classList.add(...classes);
        spanPaginationNumber.addEventListener("click", async () => {
          const size = inventorySummary.pageSize;

          const url = new URL(window.location.href);
          url.searchParams.set("page", i - 1);
          url.searchParams.set("size", size);
          url.searchParams.set("sort", (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy);
          window.history.pushState({}, "", url);

          await inventoryService.getInventorySummary(
            i-1,
            size,
            (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy
          )
            .then(response => {
              if(response.status === 200){
                displayInventory(response.data);
              }
            })
            .catch(error => {
              console.error("There was a problem fetching inventory summary: " + error);
            });
        });
      }

      const btnGreaterThan = document.createElement("button");
      classes = ["p-[.5rem]", "rounded-full", "border-1"];
      btnGreaterThan.classList.add(...classes);
      if(currentPageNo != totalPages - 1)
        classes = ["border-dividerColor", "text-primaryColor", "cursor-pointer"];
      else{
        classes = ["border-borderColor", "text-borderColor", "cursor-not-allowed"]
        btnGreaterThan.disabled = true;
      }
      btnGreaterThan.classList.add(...classes);
      btnGreaterThan.textContent = ">";
      btnGreaterThan.type = "button";
      btnGreaterThan.addEventListener("click", async () => {
        const size = inventorySummary.pageSize;

        const url = new URL(window.location.href);
        url.searchParams.set("page", currentPageNo + 1);
        url.searchParams.set("size", size);
        url.searchParams.set("sort", (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy);
        window.history.pushState({}, "", url);

        await inventoryService.getInventorySummary(
          currentPageNo + 1, 
          size, 
          (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy
        )
          .then(response => {
            if(response.status === 200){
              displayInventory(response.data);
            }
          })
          .catch(error => {
            console.error("There was a problem during fetching of inventory summary: " + error);
          });
      });
      divPaginationElement.appendChild(btnGreaterThan);

      divPaginationCntr.appendChild(divPaginationElement);
      divIntenvorySummary.appendChild(divPaginationCntr);
    }else{
      const spanNoRecord = document.createElement("span");
      classes = ["font-extrabold"];
      spanNoRecord.classList.add(...classes);
      spanNoRecord.textContent = "No record";
      divIntenvorySummary.appendChild(spanNoRecord);
    }

    container.appendChild(divIntenvorySummary);
  }
}