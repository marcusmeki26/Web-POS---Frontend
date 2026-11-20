import { transactionLineService } from "../../services/transactionservice";
import { createCancelBtn, createDefaultBtn, createInputTextNew, createOkButton, createSelect, getPhAmountFormat } from "../../utilities";

export async function renderLine(container){
  sessionStorage.setItem("active-tab", "transaction-line");  

  const size = 20;
  const page = 0;
  const sortBy = "receiptNo";
  let filterSelectCount = 1;

  const phFormatAmount = getPhAmountFormat();
  let classes = [];

  await transactionLineService.getTransactionLine(
      (page == null) ? PAGINATION_CONFIG.DEFAULT_PAGE_NO : page,
      (size == null) ? PAGINATION_CONFIG.DEFUALT_PAGE_SIZE : size, 
      (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy
    )
      .then(response => {
        if(response.status === 200){
          displayTransactionLine(response.data);
        }else
          console.error("Unhandled status code: ", response.status);
      })
      .catch(error => {
        console.error("There was a problem fetching transaction summary: ", error);
      });
  
  function displayTransactionLine(transactionLine){
    const sectionAppRef = document.getElementById("app");
    if(sectionAppRef.children.length === 1){
      sectionAppRef.removeChild(sectionAppRef.children[0]);
    }

    let transactionLineContent = transactionLine.content;

    const divTransactionLine = document.createElement("div");
    classes = ["flex", "flex-col", "p-[.6rem]", "text-primaryColor", "text-sm", "w-full", "h-full"];
    divTransactionLine.classList.add(...classes);

    const divFilterCntr = document.createElement("div"); 
    classes = ["border-b-1", "border-borderColor", "pb-3"];
    divFilterCntr.classList.add(...classes);
    const btnFilter = createDefaultBtn("Filter");
    btnFilter.classList.remove("w-full");
    btnFilter.classList.add("w-[10%]");
    btnFilter.type = "button";
    btnFilter.addEventListener("click", async () => {
      let tableFields = [];
      await transactionLineService.getTransactionLineFields()
        .then(response => {
          if(response.status === 200){
            tableFields = response.data;
          }
        })
        .catch(error => {
          console.error("There was a problem fetching the field of transaction summary, ", error);
          return;
        })

      const body = document.getElementById("body")

      const divPopupFilter = document.createElement("div");
      classes = ["flex", "justify-center", "items-center", "absolute", "w-full", "h-full", "bg-secondaryBg/50", "text-primaryBg", "z-[3]"];
      divPopupFilter.classList.add(...classes);

      const divPopupFilterCntr = document.createElement("div");
      classes = ["flex", "flex-col", "gap-[.6rem]", "w-[35.5%]", "h-max","bg-primaryBg", "p-2", "rounded-md", "shadow-md"];
      divPopupFilterCntr.classList.add(...classes);

      const spanAddTitle = document.createElement("span");
      classes = ["text-3xl", "font-extrabold", "text-primaryColor"];
      spanAddTitle.classList.add(...classes);
      spanAddTitle.textContent = "Add Filter";
      divPopupFilterCntr.appendChild(spanAddTitle);
      
      const formFilter = document.createElement("form");
      classes = ["flex", "flex-col", "gap-[.5rem]", "text-black"];
      formFilter.classList.add(...classes);

      const btnAddFilter = createDefaultBtn("Add filter");
      btnAddFilter.type = "button";
      btnAddFilter.classList.remove("w-full");
      btnAddFilter.classList.add("w-[30%]");
      btnAddFilter.addEventListener("click", () => {
        addFilter(formFilter, tableFields);
        if(tableFields.length == filterSelectCount){
          btnAddFilter.disabled = true;
        }
      });
      divPopupFilterCntr.appendChild(btnAddFilter);
      
      addFilter(formFilter, tableFields);

      const divBtnCntr = document.createElement("div");
      classes = ["col-span-full", "flex", "gap-[.3rem]"];
      divBtnCntr.classList.add(...classes);
      const searchBtn = createOkButton("Search");
      searchBtn.type = "button";
      divBtnCntr.appendChild(searchBtn);
      const cancelBtn = createCancelBtn("Cancel");
      cancelBtn.type = "button";
      divBtnCntr.appendChild(cancelBtn);
      
      divPopupFilterCntr.appendChild(formFilter);
      divPopupFilterCntr.appendChild(divBtnCntr);
      divPopupFilter.appendChild(divPopupFilterCntr);
      body.appendChild(divPopupFilter);

      searchBtn.addEventListener("click", async () => {
        const formFilterChildren = formFilter.children;

        let filters = [];
        const url = new URL(window.location.href);
        Array.from(formFilterChildren).forEach(child => {
          const selectRef = child.children[0];
          const inputRef = child.children[1];

          const selectValue = selectRef.value.replace(" ", "");
          const inputValue = inputRef.value.replaceAll(" ", "");

          const firstValueIndex = inputValue.search(/[0-9a-zA-Z]/);

          if(inputValue != ""){
            let filterRequest = {};

            const fieldName = selectValue[0].toLowerCase() + selectValue.slice(1, selectValue.length);
            let operator, value;
            if(firstValueIndex == 0){
              operator = '=';
              value = inputValue.slice(0, inputValue.length);
            }else{
              operator = inputValue.slice(0, firstValueIndex);
              value = inputValue.slice(firstValueIndex, inputValue.length);
            }
            
            filterRequest["field"] = fieldName;
            filterRequest["operator"] = operator;
            filterRequest["value"] = value;

            filters.push(filterRequest);
            
            url.searchParams.set(fieldName, inputValue);
          }
        });

        window.history.pushState({}, "", url);

        await transactionLineService.getTransactionLineWithFilters(page, size, sortBy, filters)
          .then(response => {
            if(response.status === 200){
              displayTransactionLine(response.data);
            }
          })
          .catch(error => {
            console.error("There was a problem during fetching of transaction line: ", error);
            return;
          });
      });

      cancelBtn.addEventListener("click", () => {
        body.removeChild(divPopupFilter);
      });
    });
    divFilterCntr.appendChild(btnFilter);
    divTransactionLine.appendChild(divFilterCntr);

    if(transactionLineContent.length > 0){
      const divTableCntr = document.createElement("div");
      classes = ["flex", "flex-col", "justify-between", "h-full", "pt-3"];
      divTableCntr.classList.add(...classes);

      const tableTransactionLine = document.createElement("table");
      classes = ["w-full"];
      tableTransactionLine.classList.add(...classes);
      
      const tHead = document.createElement("thead");
      const trHeader = document.createElement("tr");
      classes = ["text-xs", "text-left"];
      // Receipt No.
      const thReceiptNo = document.createElement("th");
      thReceiptNo.classList.add(...classes);
      thReceiptNo.textContent = "Receipt No.";
      trHeader.appendChild(thReceiptNo);
      // Price
      const thPrice = document.createElement("th");
      thPrice.classList.add(...classes);
      thPrice.textContent = "Price";
      trHeader.appendChild(thPrice);
      // Gross Amount
      const thGrossAmount = document.createElement("th");
      thGrossAmount.classList.add(...classes);
      thGrossAmount.textContent = "Gross Amount";
      trHeader.appendChild(thGrossAmount);
      // Net Amount
      const thNetAmount = document.createElement("th");
      thNetAmount.classList.add(...classes);
      thNetAmount.textContent = "Net Amount";
      trHeader.appendChild(thNetAmount);
      // VAT Amount
      const thVatAmount = document.createElement("th");
      thVatAmount.classList.add(...classes);
      thVatAmount.textContent = "VAT Amount";
      trHeader.appendChild(thVatAmount);
      // Discount Amount
      const thDiscountAmount = document.createElement("th");
      thDiscountAmount.classList.add(...classes);
      thDiscountAmount.textContent = "Discount Amount";
      trHeader.appendChild(thDiscountAmount);
      // Quantity
      const thQuantity = document.createElement("th");
      thQuantity.classList.add(...classes);
      thQuantity.textContent = "Quantity";
      trHeader.appendChild(thQuantity);
      // Food Number
      const thFoodNumber = document.createElement("th");
      thFoodNumber.classList.add(...classes);
      thFoodNumber.textContent = "Food Number";
      trHeader.appendChild(thFoodNumber);
      // Food Description
      const thFoodDescription = document.createElement("th");
      thFoodDescription.classList.add(...classes);
      thFoodDescription.textContent = "Food Description";
      trHeader.appendChild(thFoodDescription);
      // Size
      const thSize = document.createElement("th");
      thSize.classList.add(...classes);
      thSize.textContent = "Size";
      trHeader.appendChild(thSize);
      // Table Id
      const thTableId = document.createElement("th");
      thTableId.classList.add(...classes);
      thTableId.textContent = "Table Id";
      trHeader.appendChild(thTableId);
      // Cashier ID
      const thCashierId = document.createElement("th");
      thCashierId.classList.add(...classes);
      thCashierId.textContent = "Cashier ID";
      trHeader.appendChild(thCashierId);
      tHead.appendChild(trHeader);
      tableTransactionLine.appendChild(tHead);

      const tBody = document.createElement("tbody");
      transactionLineContent.forEach(transLine => {
        const trBody = document.createElement("tr");
        // Receipt No.
        const tdReceiptNo = document.createElement("td");
        tdReceiptNo.textContent = transLine.receiptNo;
        trBody.appendChild(tdReceiptNo);
        // Price
        const tdPrice = document.createElement("td");
        tdPrice.textContent = phFormatAmount.format(transLine.price);
        trBody.appendChild(tdPrice);
        // Gross Amount
        const tdGrossAmount = document.createElement("td");
        tdGrossAmount.textContent = phFormatAmount.format(transLine.grossAmount);
        trBody.appendChild(tdGrossAmount);
        // Net Amount
        const tdNetAmount = document.createElement("td");
        tdNetAmount.textContent = phFormatAmount.format(transLine.netAmount);
        trBody.appendChild(tdNetAmount);
        // VAT Amount
        const tdVatAmount = document.createElement("td");
        tdVatAmount.textContent = phFormatAmount.format(transLine.vatAmount);
        trBody.appendChild(tdVatAmount);
        // Discount Amount
        const tdDiscountAmount = document.createElement("td");
        tdDiscountAmount.textContent = phFormatAmount.format(transLine.discountAmount);
        trBody.appendChild(tdDiscountAmount);
        // Quantity
        const tdQuantity = document.createElement("td");
        tdQuantity.textContent = transLine.quantity
        trBody.appendChild(tdQuantity);
        // Food Number
        const tdFoodNumber = document.createElement("td");
        tdFoodNumber.textContent = transLine.number
        trBody.appendChild(tdFoodNumber);
        // Food Description
        const tdFoodDescription = document.createElement("td");
        tdFoodDescription.textContent = transLine.foodDescription
        trBody.appendChild(tdFoodDescription);
        // Size
        const tdSize = document.createElement("td");
        tdSize.textContent = transLine.size
        trBody.appendChild(tdSize);
        // Table Id
        const tdTableId = document.createElement("td");
        tdTableId.textContent = transLine.tableId
        trBody.appendChild(tdTableId);
        // Cashier ID
        const tdCashierId = document.createElement("td");
        tdCashierId.textContent = transLine.cashierId;
        trBody.appendChild(tdCashierId);
        tBody.appendChild(trBody);
      });
      tableTransactionLine.appendChild(tBody);
      divTableCntr.appendChild(tableTransactionLine);

      // Pagination
      const currentPageNo = transactionLine.pageNumber;
      const totalPages = transactionLine.totalPages;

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
        const size = transactionLine.pageSize;

        const url = new URL(window.location.href);
        url.searchParams.set("page", currentPageNo - 1);
        url.searchParams.set("size", size);
        url.searchParams.set("sort", (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy);
        window.history.pushState({}, "", url);

        await transactionLineService.getTransactionSummary(
          currentPageNo - 1, 
          size, 
          (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy
        )
          .then(response => {
            if(response.status === 200){
              displayTransactionLine(response.data);
            }
          })
          .catch(error => {
            console.error("There was a problem during fetching of transaction line: " + error);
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
          const size = transactionLine.pageSize;

          const url = new URL(window.location.href);
          url.searchParams.set("page", i - 1);
          url.searchParams.set("size", size);
          url.searchParams.set("sort", (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy);
          window.history.pushState({}, "", url);

          await transactionLineService.getTransactionSummary(
            i-1,
            size,
            (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy
          )
            .then(response => {
              if(response.status === 200){
                displayTransactionLine(response.data);
              }
            })
            .catch(error => {
              console.error("There was a problem fetching transaction line: " + error);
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
          const size = transactionLine.pageSize;
  
          const url = new URL(window.location.href);
          url.searchParams.set("page", currentPageNo + 1);
          url.searchParams.set("size", size);
          url.searchParams.set("sort", (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy);
          window.history.pushState({}, "", url);
  
          await transactionLineService.getTransactionSummary(
            currentPageNo + 1, 
            size, 
            (sortBy == null) ? PAGINATION_CONFIG.DEFAULT_SORT_BY_FIELD : sortBy
          )
            .then(response => {
              if(response.status === 200){
                displayTransactionLine(response.data);
              }
            })
            .catch(error => {
              console.error("There was a problem during fetching of transaction line: " + error);
            });
        });
        divPaginationElement.appendChild(btnGreaterThan);

      divPaginationCntr.appendChild(divPaginationElement);
      divTableCntr.appendChild(divPaginationCntr);
      divTransactionLine.appendChild(divTableCntr);
    }else{
      const spanNoRecord = document.createElement("span");
      classes = ["font-extrabold"];
      spanNoRecord.classList.add(...classes);
      spanNoRecord.textContent = "No record";
      divTransactionLine.appendChild(spanNoRecord);
    }

    container.appendChild(divTransactionLine);
  }

  function addFilter(formFilter, tableFields){
    const divFilterElements = document.createElement("div");
    classes = ["flex", "gap-[.5rem]"];
    divFilterElements.classList.add(...classes);
    const selectFilter = createSelect(`filter-${filterSelectCount}`);
    filterSelectCount++;
    tableFields.forEach(field => {
      selectFilter.add(new Option(field, field));
    });
    divFilterElements.appendChild(selectFilter);
    const inputFilter = createInputTextNew();
    inputFilter.name = `filter-${filterSelectCount}`;
    divFilterElements.appendChild(inputFilter);
    const divDeleteSvgCntr = document.createElement("div");
    divDeleteSvgCntr.id = "delete-variant-svg-cntr";
    divDeleteSvgCntr.innerHTML = `
      <svg class="cursor-pointer stroke-errorAlert hover:stroke-errorAlert/50" width="25" height="25" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M35.1016 9.90002L33.9861 27.9452C33.701 32.5555 33.5586 34.8608 32.403 36.5182C31.8315 37.3376 31.096 38.0292 30.2428 38.5488C28.5173 39.6 26.2078 39.6 21.5884 39.6C16.9632 39.6 14.6505 39.6 12.9239 38.5468C12.0702 38.0263 11.3344 37.3335 10.7632 36.5127C9.60795 34.8527 9.46857 32.5442 9.18986 27.9274L8.10156 9.90002" stroke-width="2.7" stroke-linecap="round"/>
        <path d="M5.39844 9.89998H37.7984M28.8987 9.89998L27.67 7.36509C26.8537 5.68124 26.4455 4.83931 25.7415 4.31423C25.5854 4.19776 25.42 4.09415 25.247 4.00444C24.4675 3.59998 23.5318 3.59998 21.6605 3.59998C19.7423 3.59998 18.7832 3.59998 17.9907 4.02139C17.815 4.11479 17.6474 4.2226 17.4896 4.34368C16.7774 4.89004 16.3796 5.76277 15.5839 7.50824L14.4937 9.89998" stroke-width="2.7" stroke-linecap="round"/>
        <path d="M17.1016 29.7V18.9" stroke-width="2.7" stroke-linecap="round"/>
        <path d="M26.1016 29.7V18.9" stroke-width="2.7" stroke-linecap="round"/>
      </svg>
    `;
    divFilterElements.appendChild(divDeleteSvgCntr);
    formFilter.appendChild(divFilterElements);

    divDeleteSvgCntr.addEventListener("click", () => {
      formFilter.removeChild(divFilterElements);
    });
  }
}