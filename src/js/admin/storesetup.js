import { storeInformationService } from "../services/storeinformationservice";
import { createCancelBtn, createDefaultBtn, createInputTextNew, createLabelNew, createOkButton } from "../utilities";

export async function renderStoreSetup(container){
  sessionStorage.setItem("active-tab", "store-setup");

  let classes;

  await storeInformationService.getStoreInformation()
      .then(response => {
        displayStoreInformation(response.data);
      })
      .catch(error => {
        console.error("There was a problem fetching store information: ", error);
      })

  function displayStoreInformation(storeInformation){
    const sectionAppRef = document.getElementById("app");
    if(sectionAppRef.children.length === 1){
      sectionAppRef.removeChild(sectionAppRef.children[0]);
    }

    const section = document.createElement("section");
    classes = ["flex", "flex-col", "h-full", "min-h-0", "max-h-max"];
    section.classList.add(...classes);
    section.id = "store-information-container";

    const divFirstRow = document.createElement("div");
    classes = ["flex-1", "flex", "flex-col", "gap-[.6rem]", "border-b-1", "border-borderColor", "p-3"];
    divFirstRow.classList.add(...classes);

    const divFRTS = document.createElement("div");
    divFRTS.id = "first-row-top-side";
    classes = ["flex", "gap-2"];
    divFRTS.classList.add(...classes);

    const btnEditStoreInformation = createDefaultBtn("Edit store information");
    btnEditStoreInformation.classList.remove("w-full");
    btnEditStoreInformation.classList.add("w-[20%]");
    btnEditStoreInformation.type = "button";
    btnEditStoreInformation.addEventListener("click", () => {
      const body = document.getElementById("body");

      const divEditStoreInformation = document.createElement("div");
      classes = ["flex", "justify-center", "items-center", "absolute", "w-full", "h-full", "bg-secondaryBg/50", "text-primaryBg", "z-[3]"];
      divEditStoreInformation.classList.add(...classes);

      const divEditStoreInformationCntr = document.createElement("div");
      classes = ["flex", "flex-col", "gap-[.6rem]", "w-[30%]", "h-max","bg-primaryBg", "p-2", "rounded-md", "shadow-md"];
      divEditStoreInformationCntr.classList.add(...classes);

      const spanEditStoreInformation = document.createElement("span");
      classes = ["text-3xl", "font-extrabold", "text-primaryColor"];
      spanEditStoreInformation.classList.add(...classes);
      spanEditStoreInformation.textContent = "Edit Store Information";
      divEditStoreInformationCntr.appendChild(spanEditStoreInformation);

      const formEditStoreInformation = document.createElement("form");
      classes = ["flex", "flex-col", "gap-[.5rem]", "text-black"];
      formEditStoreInformation.classList.add(...classes);

      // Company Information
      // Company name
      const divFormCompanyNameCntr = document.createElement("div");
      const inputCompanyName = createInputTextNew("company-information-name", "company-name", storeInformation.companyName);
      const lblCompanyName = createLabelNew("Company Name", "company-information-name");
      divFormCompanyNameCntr.appendChild(lblCompanyName);
      divFormCompanyNameCntr.appendChild(inputCompanyName);
      formEditStoreInformation.appendChild(divFormCompanyNameCntr);
      // Company Address
      const divFormCompanyAddressCntr = document.createElement("div");
      const inputCompanyAddress = createInputTextNew("company-information-address", "company-address", storeInformation.companyAddress);
      const lblCompanyAddress = createLabelNew("Company Address", "company-information-address");
      divFormCompanyAddressCntr.appendChild(lblCompanyAddress);
      divFormCompanyAddressCntr.appendChild(inputCompanyAddress);
      formEditStoreInformation.appendChild(divFormCompanyAddressCntr);
      // Company Contact No
      const divFormCompanyContactNoCntr = document.createElement("div");
      const inputCompanyContacyNo = createInputTextNew("company-information-contact-no", "company-contact-no", storeInformation.companyContactNo);
      const lblCompanyContactNo = createLabelNew("Company Contact No", "company-information-contact-no");
      divFormCompanyContactNoCntr.appendChild(lblCompanyContactNo);
      divFormCompanyContactNoCntr.appendChild(inputCompanyContacyNo);
      formEditStoreInformation.appendChild(divFormCompanyContactNoCntr);
      // Company Email
      const divCompanyEmailCntr = document.createElement("div");
      const inputCompanyEmail = createInputTextNew("company-information-email", "company-email", storeInformation.companyEmail);
      const lblCompanyEmail = createLabelNew("Company Email", "company-information-email");
      divCompanyEmailCntr.appendChild(lblCompanyEmail);
      divCompanyEmailCntr.appendChild(inputCompanyEmail);
      formEditStoreInformation.appendChild(divCompanyEmailCntr);
      
      // Store Information
      // Tax Percent
      const divStoreInformationTaxPercent = document.createElement("div");
      const inputStoreInformationTaxPercent = createInputTextNew("store-information-tax-percent", "store-information-tax-percent", storeInformation.taxPercent);
      const lblStoreInformationTaxPercent = createLabelNew("Tax Percent", "store-information-tax-percent");
      divStoreInformationTaxPercent.appendChild(lblStoreInformationTaxPercent);
      divStoreInformationTaxPercent.appendChild(inputStoreInformationTaxPercent);
      formEditStoreInformation.appendChild(divStoreInformationTaxPercent);

      const divBtnCntr = document.createElement("div");
      classes = ["col-span-full", "flex", "gap-[.3rem]"];
      divBtnCntr.classList.add(...classes);
      const updateBtn = createOkButton("Update");
      updateBtn.type = "button";
      divBtnCntr.appendChild(updateBtn);
      const cancelBtn = createCancelBtn("Cancel");
      cancelBtn.type = "button";
      divBtnCntr.appendChild(cancelBtn);
      formEditStoreInformation.appendChild(divBtnCntr);
      
      divEditStoreInformationCntr.appendChild(formEditStoreInformation);
      divEditStoreInformation.appendChild(divEditStoreInformationCntr);
      body.appendChild(divEditStoreInformation);

      updateBtn.addEventListener("click", async () => {
        const companyName = inputCompanyName.value.trim();
        const companyAddress = inputCompanyAddress.value.trim();
        const companyContactNo = inputCompanyContacyNo.value.trim();
        const companyEmail = inputCompanyEmail.value.trim();
        const taxPercent = inputStoreInformationTaxPercent.value.trim();

        if(
          companyName == "" ||
          companyAddress == "" ||
          companyContactNo == "" ||
          companyEmail == "" || 
          taxPercent == ""
        ){
          alert("Please fill missing fields");
          return;
        }

        const updateStoreInformation = {
          companyName: companyName,
          companyAddress: companyAddress,
          companyContactNo: companyContactNo,
          companyEmail: companyEmail,
          taxPercent: taxPercent
        }

        await storeInformationService.updateStoreInformation(updateStoreInformation)
          .then(response => {
            displayStoreInformation(response.data);
            body.removeChild(divEditStoreInformation);
          })
          .catch(error => {
            console.error("There was a problem updating store information");
          })
      });

      cancelBtn.addEventListener("click", () => {
        body.removeChild(divEditStoreInformation);
      });
    });
    divFRTS.appendChild(btnEditStoreInformation);
    divFirstRow.appendChild(divFRTS);
    section.appendChild(divFirstRow);
    container.appendChild(section);

    if(storeInformation != null){
      const divSecondRow = document.createElement("div");
      classes = ["text-primaryColor", "flex-16", "p-3", "flex", "flex-col", "gap-[.5rem]", "min-h-0", "h-full"];
      divSecondRow.classList.add(...classes);

      // Company information details
      const divCompanyInformationDetails = document.createElement("div");
      const h1CompanyInfoTitle = document.createElement("h1");
      classes = ["font-extrabold"];
      h1CompanyInfoTitle.classList.add(...classes);
      h1CompanyInfoTitle.textContent = "Company Information";
      divCompanyInformationDetails.appendChild(h1CompanyInfoTitle);
      
      // Company Information row 1
      const divCompanyDetail1 = document.createElement("div");
      classes = ["grid", "grid-cols-2"];
      divCompanyDetail1.classList.add(...classes);
      const divCompanyDetail1_1 = document.createElement("div");
      classes = ["flex", "gap-[.6rem]"];
      divCompanyDetail1_1.classList.add(...classes);
      const spanCompanyName = document.createElement("span");
      spanCompanyName.textContent = "Company Name: ";
      divCompanyDetail1_1.appendChild(spanCompanyName);
      const spanCompanyNameValue = document.createElement("span");
      spanCompanyNameValue.textContent = storeInformation.companyName;
      divCompanyDetail1_1.appendChild(spanCompanyNameValue);
      divCompanyDetail1.appendChild(divCompanyDetail1_1);
      const divCompanyDetail1_2 = document.createElement("div");
      classes = ["flex", "gap-[.6rem]"];
      divCompanyDetail1_2.classList.add(...classes);
      const spanCompanyAddress = document.createElement("span");
      spanCompanyAddress.textContent = "Company Address: ";
      divCompanyDetail1_2.appendChild(spanCompanyAddress);
      const spanCompanyAddressValue = document.createElement("span"); 
      spanCompanyAddressValue.textContent = storeInformation.companyAddress;
      divCompanyDetail1_2.appendChild(spanCompanyAddressValue);
      divCompanyDetail1.appendChild(divCompanyDetail1_2);
      divCompanyInformationDetails.appendChild(divCompanyDetail1);

      // Company Information row 2
      const divCompanyDetail2 = document.createElement("div");
      classes = ["grid", "grid-cols-2"];
      divCompanyDetail2.classList.add(...classes);
      const divCompanyDetail2_1 = document.createElement("div");
      const spanCompanyContactNo = document.createElement("span");
      spanCompanyContactNo.textContent = "Contact No.: ";
      const spanCompanyContactNoValue = document.createElement("span");
      spanCompanyContactNoValue.textContent = storeInformation.companyContactNo;
      divCompanyDetail2_1.appendChild(spanCompanyContactNo);
      divCompanyDetail2_1.appendChild(spanCompanyContactNoValue);
      divCompanyDetail2.appendChild(divCompanyDetail2_1);
      const divCompanyDetail2_2 = document.createElement("div");
      const spanCompanyEmail = document.createElement("span");
      spanCompanyEmail.textContent = "Email Address: ";
      divCompanyDetail2_2.appendChild(spanCompanyEmail);
      const spanCompanyEmailValue = document.createElement("span");
      spanCompanyEmailValue.textContent = storeInformation.companyEmail;
      divCompanyDetail2_2.appendChild(spanCompanyEmailValue);
      divCompanyDetail2.appendChild(divCompanyDetail2_2);
      divCompanyInformationDetails.appendChild(divCompanyDetail2);

      // Store other details
      const divStoreDetails = document.createElement("div");
      const h1StoreDetails = document.createElement("h1");
      classes = ["font-extrabold"];
      h1StoreDetails.classList.add(...classes);
      h1StoreDetails.textContent = "Store Details";
      divStoreDetails.appendChild(h1StoreDetails);

      // Store Details row 1
      const divStoreDetail1 = document.createElement("div");
      classes = ["grid", "grid-cols-2"];
      const divStoreDetail1_1 = document.createElement("div");
      const spanTaxPercentage = document.createElement("span");
      spanTaxPercentage.textContent = "Tax percentage: ";
      divStoreDetail1_1.appendChild(spanTaxPercentage);
      const spanTaxPercentageValue = document.createElement("span");
      spanTaxPercentageValue.textContent = storeInformation.taxPercent + '%';
      divStoreDetail1_1.appendChild(spanTaxPercentageValue);
      divStoreDetail1.appendChild(divStoreDetail1_1);
      divStoreDetails.appendChild(divStoreDetail1);
      
      divSecondRow.appendChild(divCompanyInformationDetails);
      divSecondRow.appendChild(divStoreDetails);
      section.appendChild(divSecondRow);
      container.appendChild(section);
    }
  }
}