import { authService } from "../services/authservice.js";
import { managerOperationService } from "../services/manageroperationservice.js";
import { createCancelBtn, createDefaultBtn, createDefaultH4, createInputPassword, createInputTextNew, createLabelNew, createOkButton, removeParams } from "../utilities.js";

export async function renderManagerOperation(container){
  sessionStorage.setItem("active-tab", "manager-operation");

  let classes;
  
  const managerName = localStorage.getItem("manager-name");
  const managerUserId = localStorage.getItem("manager-userId");
  
  if((managerName == null || managerName == "") || (managerUserId == null || managerUserId == "")){
    // Manager login prompt
    const divManagerLogin = document.createElement("div");
    classes = ["flex", "justify-center", "bg-secondaryBg/50", "text-primaryBg", "p-[.8rem]", "z-[3]"];
    divManagerLogin.classList.add(...classes);
    divManagerLogin.id = "manager-login";

    const divManagerLoginCntr = document.createElement("div");
    classes = ["flex", "flex-col", "gap-[.6rem]", "h-max","bg-primaryBg", "p-2", "rounded-md", "shadow-md"];
    divManagerLoginCntr.classList.add(...classes);

    const spanAddTitle = document.createElement("span");
    classes = ["text-3xl", "font-extrabold", "text-primaryColor"];
    spanAddTitle.classList.add(...classes);
    spanAddTitle.textContent = "Manager Login";
    divManagerLoginCntr.appendChild(spanAddTitle);

    const formManagerLogin = document.createElement("form");
    classes = ["flex", "flex-col", "gap-[.5rem]", "text-black"];
    formManagerLogin.classList.add(...classes);

    // Username
    const divFormManagerUsername = document.createElement("div");
    const inputManagerUsername = createInputTextNew("manager-username", "managerUsername");
    const lblManagerUsername = createLabelNew("Username", "manager-username");
    divFormManagerUsername.appendChild(lblManagerUsername);
    divFormManagerUsername.appendChild(inputManagerUsername);
    formManagerLogin.appendChild(divFormManagerUsername);
    
    // Username
    const divFormManagerPassword = document.createElement("div");
    const inputManagerPassword = createInputPassword("manager-password", "managerPassword");
    const lblManagerPassword = createLabelNew("Password", "manager-password");
    divFormManagerPassword.appendChild(lblManagerPassword);
    divFormManagerPassword.appendChild(inputManagerPassword);
    formManagerLogin.appendChild(divFormManagerPassword);

    const divBtnCntr = document.createElement("div");
    classes = ["col-span-full", "flex", "gap-[.3rem]"];
    divBtnCntr.classList.add(...classes);
    const loginBtn = createOkButton("Login");
    loginBtn.type = "button";
    divBtnCntr.appendChild(loginBtn);
    formManagerLogin.appendChild(divBtnCntr);

    divManagerLoginCntr.appendChild(formManagerLogin);
    divManagerLogin.appendChild(divManagerLoginCntr);
    container.appendChild(divManagerLogin);

    loginBtn.addEventListener("click", async () => {
      const managerUsername = inputManagerUsername.value.trim();
      const managerPassword = inputManagerPassword.value.trim();

      if(managerUsername == "" || managerPassword == ""){
        alert("Please fill missing fields!");
        return;
      }

      const managerLogin = {
        username: managerUsername,
        password: managerPassword
      }

      await authService.managerLogin(managerLogin)
        .then(response => {
          if(response.status === 200){
            if(localStorage.getItem("manager-name") != null || localStorage.getItem("manager-name") != "")
              displayManagerOperation();
            else
              alert("Please try again");
          }else{
            console.error("Unhandled status code: ", response.status);
            return;
          }
        })
        .catch(error => {
          console.error("There was a problem during manager login: ", error);
        });
    });
  }else{
    displayManagerOperation();
  }

  function displayManagerOperation(){
    if(container.children.length == 1)
      container.removeChild(container.children[0]);

    const divManagerOperation = document.createElement("div");
    classes = ["flex", "justify-center", "items-center", "min-h-screen", "p-[.5rem]"];
    divManagerOperation.classList.add(...classes);
    divManagerOperation.id = "manager-operation";

    const divManagerOperationCntr = document.createElement("div");
    classes = ["flex", "justify-center", "flex-wrap", "w-full", "gap-[.5rem]"];
    divManagerOperationCntr.classList.add(...classes);

    classes = ["w-[20%]", "p-[3rem]", "shadow-md"];
    let removeClasses = ["w-full", "py-[.2rem]"];
    const btnXReport = createDefaultBtn("X-Report");
    btnXReport.type = "button";
    btnXReport.classList.remove(...removeClasses);
    btnXReport.classList.add(...classes);
    divManagerOperationCntr.appendChild(btnXReport);
    btnXReport.addEventListener("click", async () => {
      await managerOperationService.generateXReport()
        .then(response => {
          if(response.status === 200){
            const companyInformation = localStorage.getItem("company-information"); 
            const parsedCompanyInformation = companyInformation ? JSON.parse(companyInformation) : null;
            console.log(parsedCompanyInformation);
            console.log(response.data);
            const xReportData = response.data;
            
            const body = document.getElementById("body");

            const divXReport = document.createElement("div");
            classes = ["flex", "justify-center", "items-center", "absolute", "w-full", "h-full", "bg-secondaryBg/50", "text-primaryBg", "p-[.7rem]", "z-[3]"];
            divXReport.classList.add(...classes);
                
            const divXReportPopup = document.createElement("div");
            // classes = ["flex", "flex-col","gap-[.6rem]", "h-max","bg-primaryBg", "p-2", "rounded-md", "shadow-md"];
            classes = ["w-[30%]", "h-max","bg-primaryBg", "p-2", "rounded-md", "shadow-md"];
            divXReportPopup.classList.add(...classes);

            // Company Information
            const divCompanyDetails = document.createElement("div");
            classes = ["flex", "flex-col", "items-center", "border-b-1", "border-borderColor"];
            divCompanyDetails.classList.add(...classes);
            const h4CompanyName = createDefaultH4(parsedCompanyInformation.companyName);
            divCompanyDetails.appendChild(h4CompanyName);
            const h4Address = createDefaultH4(parsedCompanyInformation.companyAddress);
            divCompanyDetails.appendChild(h4Address);
            divXReportPopup.appendChild(divCompanyDetails);
            
            // Teneder Details
            const divTenderDetails = document.createElement("div");
            classes = ["border-b-1", "border-borderColor"];
            divTenderDetails.classList.add(...classes);
            const divTenderDescCntr = document.createElement("div");
            classes = ["flex", "justify-between"];
            divTenderDescCntr.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanDescription = document.createElement("span");
            spanDescription.classList.add(...classes);
            spanDescription.textContent = "Description";
            divTenderDescCntr.appendChild(spanDescription);
            const spanCount = document.createElement("span");
            spanCount.classList.add(...classes);
            spanCount.textContent = "Count";
            divTenderDescCntr.appendChild(spanCount);
            const spanAmount = document.createElement("span");
            spanAmount.classList.add(...classes);
            spanAmount.textContent = "Amount";
            divTenderDescCntr.appendChild(spanAmount);
            divTenderDetails.appendChild(divTenderDescCntr);
            xReportData.tenderDetails.forEach(tender => {
              const divTenderCntr = document.createElement("div");
              classes = ["flex", "justify-between"];
              divTenderCntr.classList.add(...classes);

              classes = ["text-primaryColor"];
              const spanTenderDesc = document.createElement("span");
              spanTenderDesc.classList.add(...classes);
              spanTenderDesc.textContent = tender.description;
              divTenderCntr.appendChild(spanTenderDesc);
              
              const spanTenderCount = document.createElement("span");
              spanTenderCount.classList.add(...classes);
              spanTenderCount.textContent = tender.count;
              divTenderCntr.appendChild(spanTenderCount);
              
              const spanTenderAmount = document.createElement("span");
              spanTenderAmount.classList.add(...classes);
              spanTenderAmount.textContent = tender.amount;
              divTenderCntr.appendChild(spanTenderAmount);
              divTenderDetails.appendChild(divTenderCntr);
            });
            divXReportPopup.appendChild(divTenderDetails);

            // VAT Details
            // Vatable Sales
            classes = ["border-b-1", "border-borderColor"];
            const divVatDetails = document.createElement("div");
            divVatDetails.classList.add(...classes);
            classes = ["flex", "justify-between"];
            const divVatableSales = document.createElement("div");
            divVatableSales.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanVatableSales = document.createElement("span");
            spanVatableSales.textContent = "Vatable Sales";
            spanVatableSales.classList.add(...classes);
            divVatableSales.appendChild(spanVatableSales);
            const spanVatableSalesAmount = document.createElement("span");
            spanVatableSalesAmount.textContent = xReportData.vatableSales;
            spanVatableSalesAmount.classList.add(...classes);
            divVatableSales.appendChild(spanVatableSalesAmount);
            divVatDetails.appendChild(divVatableSales);
            // VAT Amount
            classes = ["flex", "justify-between"];
            const divVatAmount = document.createElement("div");
            divVatAmount.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanVatAmount = document.createElement("span");
            spanVatAmount.textContent = "VAT Amount";
            spanVatAmount.classList.add(...classes);
            divVatAmount.appendChild(spanVatAmount);
            const spanVatAmountAmount = document.createElement("span");
            spanVatAmountAmount.textContent = xReportData.vatAmount;
            spanVatAmountAmount.classList.add(...classes);
            divVatAmount.appendChild(spanVatAmountAmount);
            divVatDetails.appendChild(divVatAmount);
            // VAT Exempt Sales
            classes = ["flex", "justify-between"];
            const divVatExemptSales = document.createElement("div");
            divVatExemptSales.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanVatExemptSales = document.createElement("span");
            spanVatExemptSales.textContent = "VAT Exempt Sales";
            spanVatExemptSales.classList.add(...classes);
            divVatExemptSales.appendChild(spanVatExemptSales);
            const spanVatExemptSalesAmount = document.createElement("span");
            spanVatExemptSalesAmount.textContent = xReportData.vatExemptSales;
            spanVatExemptSalesAmount.classList.add(...classes);
            divVatExemptSales.appendChild(spanVatExemptSalesAmount);
            divVatDetails.appendChild(divVatExemptSales);
            // Zero-Rated Sales
            classes = ["flex", "justify-between"];
            const divZeroRatedSales = document.createElement("div");
            divZeroRatedSales.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanZeroRatedSales = document.createElement("span");
            spanZeroRatedSales.textContent = "Zero-Rated Sales";
            spanZeroRatedSales.classList.add(...classes);
            divZeroRatedSales.appendChild(spanZeroRatedSales);
            const spanZeroRatedSalesAmount = document.createElement("span");
            spanZeroRatedSalesAmount.textContent = xReportData.zeroRatedSales;
            spanZeroRatedSalesAmount.classList.add(...classes);
            divZeroRatedSales.appendChild(spanZeroRatedSalesAmount);
            divVatDetails.appendChild(divZeroRatedSales);
            divXReportPopup.appendChild(divVatDetails);

            // Total VAT Details
            const totalVatDetails = xReportData.vatableSales + xReportData.vatAmount + xReportData.vatExemptSales + xReportData.zeroRatedSales;
            classes = ["flex", "justify-between", "border-b-1", "border-borderColor"];
            const divTotalVatDetails = document.createElement("div");
            divTotalVatDetails.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanTotalVatDetails = document.createElement("span");
            spanTotalVatDetails.textContent = "Total";
            spanTotalVatDetails.classList.add(...classes);
            divTotalVatDetails.appendChild(spanTotalVatDetails);
            const spanTotalVatDetailsAmount = document.createElement("span");
            spanTotalVatDetailsAmount.textContent = totalVatDetails;
            spanTotalVatDetailsAmount.classList.add(...classes);
            divTotalVatDetails.appendChild(spanTotalVatDetailsAmount);
            divXReportPopup.appendChild(divTotalVatDetails);
            
            // Footer Details
            const divFooterDetails = document.createElement("div");
            // Beginning SI
            classes = ["flex", "justify-between"];
            const divBeginningSi = document.createElement("div");
            divBeginningSi.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanBeginningSi = document.createElement("span");
            spanBeginningSi.textContent = "Beg. SI #";
            spanBeginningSi.classList.add(...classes);
            divBeginningSi.appendChild(spanBeginningSi);
            const spanBeginningSiValue = document.createElement("span");
            spanBeginningSiValue.textContent = xReportData.beginningSi;
            spanBeginningSiValue.classList.add(...classes);
            divBeginningSi.appendChild(spanBeginningSiValue);
            divFooterDetails.appendChild(divBeginningSi);
            // Ending SI
            classes = ["flex", "justify-between"];
            const divEndingSi = document.createElement("div");
            divEndingSi.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanEndingSi = document.createElement("span");
            spanEndingSi.textContent = "End. SI #";
            spanEndingSi.classList.add(...classes);
            divEndingSi.appendChild(spanEndingSi);
            const spanEndingSiValue = document.createElement("span");
            spanEndingSiValue.textContent = xReportData.endingSi;
            spanEndingSiValue.classList.add(...classes);
            divEndingSi.appendChild(spanEndingSiValue);
            divFooterDetails.appendChild(divEndingSi);
            // Old Accumulated Sales
            classes = ["flex", "justify-between"];
            const divOldAccumSales = document.createElement("div");
            divOldAccumSales.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanOldAccumSales = document.createElement("span");
            spanOldAccumSales.textContent = "Old Accumulated Sales";
            spanOldAccumSales.classList.add(...classes);
            divOldAccumSales.appendChild(spanOldAccumSales);
            const spanOldAccumSalesValue = document.createElement("span");
            spanOldAccumSalesValue.textContent = xReportData.oldAccumulatedSales;
            spanOldAccumSalesValue.classList.add(...classes);
            divOldAccumSales.appendChild(spanOldAccumSalesValue);
            divFooterDetails.appendChild(divOldAccumSales);
            // New Accumulated Sales
            classes = ["flex", "justify-between"];
            const divNewAccumSales = document.createElement("div");
            divNewAccumSales.classList.add(...classes);
            classes = ["text-primaryColor"];
            const spanNewAccumSales = document.createElement("span");
            spanNewAccumSales.textContent = "New Accumulated Sales";
            spanNewAccumSales.classList.add(...classes);
            divNewAccumSales.appendChild(spanNewAccumSales);
            const spanNewAccumSalesvalue = document.createElement("span");
            spanNewAccumSalesvalue.textContent = xReportData.newAccumulatedSales;
            spanNewAccumSalesvalue.classList.add(...classes);
            divNewAccumSales.appendChild(spanNewAccumSalesvalue);
            divFooterDetails.appendChild(divNewAccumSales);
            divXReportPopup.appendChild(divFooterDetails);

            const btnOk = createOkButton();
            divXReportPopup.appendChild(btnOk);

            divXReport.appendChild(divXReportPopup);
            body.appendChild(divXReport);

            btnOk.addEventListener("click", () => {
              removeParams();
              body.removeChild(divXReport);
              window.location.reload();
            });
          }else{
            console.error("Unhandled status code: ", response.status);
            return;
          }
        })
        .catch(error => { 
          console.error("There was a problem during fetching of X-Report details: ", error);
        })
    });

    const btnYReport = createDefaultBtn("Y-Report");
    btnYReport.type = "button";
    btnYReport.classList.remove(...removeClasses);
    btnYReport.classList.add(...classes);
    divManagerOperationCntr.appendChild(btnYReport);

    const btnZReport = createDefaultBtn("Z-Report");
    btnZReport.type = "button";
    btnZReport.classList.remove(...removeClasses);
    btnZReport.classList.add(...classes);
    divManagerOperationCntr.appendChild(btnZReport);

    divManagerOperation.appendChild(divManagerOperationCntr);
    container.appendChild(divManagerOperation);
  }
}