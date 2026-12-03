import { updateTime } from './pos/datefunction.js';
import { authService, getRole } from './services/authservice.js';
import { storeInformationService } from './services/storeinformationservice.js';
import { removeParams } from './utilities.js';

// We can make use of sweetalert2 :REMOVE-COMMENT
// Add store setup on owner page :REMOVE-COMMENT

const basePath = import.meta.env.VITE_ROOT_PROJECT_PATH;
let classes;

// Think of a way on how to solve this since during href or reload in-memory value of access_token is erased :REMOVE-COMMENT
await authService.refresh(); 
const roles = getRole();

populateNavItem();

// Entry point
const currTab = sessionStorage.getItem("active-tab");
navigate(currTab);

initNavOnClick();

updateTime();
setInterval(updateTime, 1000);

// Landing page utilities
const userCollapsibleInfo = document.getElementById("user-collapsible");
userCollapsibleInfo.addEventListener("click", () => {
  // Temp logout functionality
  sessionStorage.clear();
  localStorage.clear();
  window.location.href = "http://localhost:5173";
});
//

async function navigate(page){
  await storeInformationService.getCompanyInformation()
    .then(response => {
      if(response.status == 200){
        localStorage.setItem("company-information", JSON.stringify(response.data));
        const spanCompanyNameRef = document.getElementById("company-name");
        spanCompanyNameRef.textContent = response.data.companyName;
      }else{
        const spanCompanyNameRef = document.getElementById("company-name");
        spanCompanyNameRef.textContent = "Default Name";
        console.error("Unhandled status code: ", response.status);
      }
    })
    .catch(error => {
      console.error("There was a problem fetching company information: ", error);
    });

  const spanUsernameRef = document.getElementById("user-username");
  spanUsernameRef.textContent = localStorage.getItem("user-username");

  const app = document.getElementById("app");
  if(app)
    app.innerHTML = "";

  const navLinks = document.getElementById("navigation-list");
  if(navLinks){
    // Removes .active class on li
    for(const child of navLinks.children){
      if(child.children.length > 1){
        if(child.lastElementChild.children.length > 0){
          for(const liChild of child.lastElementChild.lastElementChild.children)
            liChild.classList.remove("active");
        }
      }else{
        child.classList.remove("active");
      }
    }
  }

  if(roles.includes("CASHIER", "MANAGER")){
    if(page === "menu-list" || page === null || page === ""){
      import('./pos/menulist.js')
      .then(({ renderMenuList }) => {
        removeParams();
        const menuList = document.getElementById("menu-list");
        menuList.classList.add("active");
  
        renderMenuList(app);
      })
      .catch((err) => {
        console.error("Failed to load module:", err);
      });
    }else if(page === "manage-table"){
      import('./pos/managetable.js')
      .then(({ renderManageTable }) => {
        removeParams();
        const manageTable = document.getElementById("manage-table");
        manageTable.classList.add("active");
  
        renderManageTable(app);
      })
      .catch((err) => {
        console.error("Failed to load module:", err);
      });
    }else if(page === "manager-operation"){
      import('./pos/manageroperation.js')
        .then(({ renderManagerOperation }) => {
          removeParams();
          const reportGeneration = document.getElementById("manager-operation");
          reportGeneration.classList.add("active");

          renderManagerOperation(app);
        })
        .catch(err => {
          console.error("Failed to load module: ", err);
        })
    }
  }else if(roles.includes("OWNER")){
    // Navigation list rendering
    if(page === "dashboard" || page === null || page === ""){
      import('./admin/dashboard.js')
      .then(({ renderDashboard }) => {
        removeParams();
        const liDashboardRef = document.getElementById("dashboard");
        liDashboardRef.classList.add("active");

        renderDashboard(app);
      })
      .catch((err) => {
        console.error("Failed to load module:", err);
      });
    }else if(page === "report"){
      import('./admin/report.js')
      .then(({ renderReport }) => {
        removeParams();
        const liReportRef = document.getElementById("report");
        liReportRef.classList.add("active");

        renderReport(app);
      })
      .catch((err) => {
        console.error("Failed to load module:", err);
      });
    }else if(page === "food"){
      import('./admin/menu/food.js')
      .then(({ renderFood }) => {
        removeParams();
        const liFoodRef = document.getElementById("food");
        liFoodRef.classList.add("active");

        renderFood(app);
      })
      .catch((err) => {
        console.error("Failed to load module:", err);
      });
    }else if(page === "category"){
      import('./admin/menu/category.js')
        .then(({ renderCategory }) => {
          removeParams();
          const liCategoryRef = document.getElementById("category");
          liCategoryRef.classList.add("active");

          renderCategory(app);
        })
    }else if(page === "variant"){
      import('./admin/menu/variant.js')
      .then(({ renderVariant }) => {
        removeParams();
        const liInventoryRef = document.getElementById("variant");
        liInventoryRef.classList.add("active");

        renderVariant(app);
      })
      .catch((err) => {
        console.error("Failed to load module:", err);
      });
    }else if(page === "inventory"){
      import('./admin/inventory.js')
      .then(({ renderInventory }) => {
        removeParams();
        const liInventoryRef = document.getElementById("inventory");
        liInventoryRef.classList.add("active");

        renderInventory(app);
      })
      .catch((err) => {
        console.error("Failed to load module:", err);
      });
    }else if(page === "summary" || page === "transaction-line"){
      import('./admin/transaction/summary.js')
        .then(({ renderSummary }) => {
          removeParams();
          const liSummaryRef = document.getElementById("summary");
          liSummaryRef.classList.add("active");

          renderSummary(app);
        })
        .catch(err => {
          console.error("Failed to load module: ", err);
        })
    }else if(page === "sales-line" || page === "transcation-line"){
      import('./admin/transaction/line.js')
        .then(({ renderLine }) => {
          removeParams();
          const liLineRef = document.getElementById("sales-line");
          liLineRef.classList.add("active");

          renderLine(app);
        })
        .catch(err => {
          console.error("Failed to load module: ", err);
        });
    }else if(page === "payment" || page === "transaction-payment"){
      import('./admin/transaction/payment.js')
        .then(({ renderPayment }) => {
          removeParams();
          const liPaymentRef = document.getElementById("payment");
          liPaymentRef.classList.add("active");

          renderPayment(app);
        })
        .catch(err => {
          console.error("Failed to load module: ", err);
        });
    }else if(page === "user"){
      import('./admin/user.js')
      .then(({ renderUser }) => {
        removeParams();
        const liUserRef = document.getElementById("user");
        liUserRef.classList.add("active");

        renderUser(app);
      })
      .catch((err) => {
        console.error("Failed to load module:", err);
      });
    }else if(page === "store-setup"){
      import('./admin/storesetup.js')
        .then(({ renderStoreSetup }) => {
          removeParams();
          const liStoreSetupRef = document.getElementById("store-setup");
          liStoreSetupRef.classList.add("active");

          renderStoreSetup(app);
        })
        .catch(err => {
          console.error("Failed to load module: ", err);
        });
    }
  }
}

function initNavOnClick(){
  const navLists = document.getElementById("navigation-list");
  if(navLists){
    for(const child of navLists.children){
      if(!child.lastElementChild.classList.contains("collapsible-content")){
        const span = child.querySelector("span");
        if (span) {
          // Get the text, remove extra whitespace, and make it lowercase
          const pageText = span.textContent.trim().toLowerCase();
    
          // Example mapping: "menu" -> "menu", "manage table" -> "manage-table"
          const pageRoute = pageText.replace(" ", "-"); 
    
          child.addEventListener("click", () => navigate(pageRoute));
        }
      }
    }
  }
}

function populateNavItem(){
  if(roles.includes("CASHIER", "MANAGER")){
    // Navigation list rendering
    const ulCntr = document.getElementById("navigation-list");
    const navItemSvg = [
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 18V10C20 8.11438 20 7.17157 19.4142 6.58579C18.8284 6 17.8856 6 16 6H4V18C4 19.8856 4 20.8284 4.58579 21.4142C5.17157 22 6.11438 22 8 22H16C17.8856 22 18.8284 22 19.4142 21.4142C20 20.8284 20 19.8856 20 18Z" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 11C13.6569 11 15 12.3431 15 14M12 11C10.3431 11 9 12.3431 9 14M12 11V10M15 14H9M15 14H16M9 14H8" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M8 18H16" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M4 6L11.3846 2.90586C13.0337 2.21492 13.8582 1.86945 14.5149 2.04543C14.9408 2.15954 15.3173 2.41193 15.5859 2.76336C16 3.30532 16 4.20355 16 6" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 17C4.5 17 4.5 16 3 16L4.17111 11.9011C4.57006 10.5048 4.76954 9.80661 5.30421 9.4033C5.83888 9 6.56499 9 8.01721 9H15.9828C17.435 9 18.1611 9 18.6958 9.4033C19.2305 9.80661 19.4299 10.5048 19.8289 11.9011L21 16C19.5 16 19.5 17 18 17C16.5 17 16.5 16 15 16C13.5 16 13.5 17 12 17C10.5 17 10.5 16 9 16C7.5 16 7.5 17 6 17Z" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M8 9V8C8 5.79086 9.79086 4 12 4M16 9V8C16 5.79086 14.2091 4 12 4M12 4V3" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 17V21M12 21H14M12 21H10" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 17L7 13" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M12 17L12 7" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M17 17L17 11" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z" stroke="#3A6EA5" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>`
    ];
    const navItems = ["Menu List", "Manage Table", "Manager Operation"];
    navItems.forEach((item, index) => {
      const li = document.createElement("li");
      classes = ["flex", "gap-[.5rem]", "items-center", "p-[.5rem]", "text-xs", "cursor-pointer"];
      li.classList.add(...classes);

      const divIconText = document.createElement("div");
      classes = ["flex", "w-full", "gap-[.5rem]", "items-center"];
      divIconText.classList.add(...classes);
      divIconText.innerHTML = navItemSvg[index];
  
      const span = document.createElement("span");
      classes = ["font-medium", "text-primaryColor"];
      span.classList.add(...classes);
      span.textContent = item;
      const liId = (item).toLowerCase().replace(" ", "-");
      li.id = liId;
      divIconText.appendChild(span);
      // li.appendChild(span);

      li.appendChild(divIconText);
  
      ulCntr.appendChild(li);
    });
  }else if(roles.includes("OWNER")){
    // Navigation list rendering
    const ulCntr = document.getElementById("navigation-list");
    const navItemSvg = [
      `<svg width="20" height="20" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M37.8008 12.1499C37.8008 8.42198 34.7788 5.3999 31.0508 5.3999C27.3228 5.3999 24.3008 8.42198 24.3008 12.1499C24.3008 15.8778 27.3228 18.8999 31.0508 18.8999C34.7788 18.8999 37.8008 15.8778 37.8008 12.1499Z" stroke="#3A6EA5" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M18.8984 12.1499C18.8984 8.42198 15.8764 5.3999 12.1484 5.3999C8.42051 5.3999 5.39844 8.42198 5.39844 12.1499C5.39844 15.8778 8.42051 18.8999 12.1484 18.8999C15.8764 18.8999 18.8984 15.8778 18.8984 12.1499Z" stroke="#3A6EA5" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M37.8008 31.05C37.8008 27.3221 34.7788 24.3 31.0508 24.3C27.3228 24.3 24.3008 27.3221 24.3008 31.05C24.3008 34.778 27.3228 37.8 31.0508 37.8C34.7788 37.8 37.8008 34.778 37.8008 31.05Z" stroke="#3A6EA5" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M18.8984 31.05C18.8984 27.3221 15.8764 24.3 12.1484 24.3C8.42051 24.3 5.39844 27.3221 5.39844 31.05C5.39844 34.778 8.42051 37.8 12.1484 37.8C15.8764 37.8 18.8984 34.778 18.8984 31.05Z" stroke="#3A6EA5" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 17L7 13" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M12 17L12 7" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M17 17L17 11" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z" stroke="#3A6EA5" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 18V10C20 8.11438 20 7.17157 19.4142 6.58579C18.8284 6 17.8856 6 16 6H4V18C4 19.8856 4 20.8284 4.58579 21.4142C5.17157 22 6.11438 22 8 22H16C17.8856 22 18.8284 22 19.4142 21.4142C20 20.8284 20 19.8856 20 18Z" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 11C13.6569 11 15 12.3431 15 14M12 11C10.3431 11 9 12.3431 9 14M12 11V10M15 14H9M15 14H16M9 14H8" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M8 18H16" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M4 6L11.3846 2.90586C13.0337 2.21492 13.8582 1.86945 14.5149 2.04543C14.9408 2.15954 15.3173 2.41193 15.5859 2.76336C16 3.30532 16 4.20355 16 6" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.5 7.5V13.5C2.5 17.2712 2.5 19.1569 3.67157 20.3284C4.84315 21.5 6.72876 21.5 10.5 21.5H13.5C17.2712 21.5 19.1569 21.5 20.3284 20.3284C21.5 19.1569 21.5 17.2712 21.5 13.5V7.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
        <path d="M2.5 7.5L3.86909 5.31461C4.73113 3.93861 5.16215 3.2506 5.84013 2.8753C6.51812 2.5 7.32998 2.5 8.95371 2.5H15.1029C16.7621 2.5 17.5918 2.5 18.2795 2.8894C18.9673 3.2788 19.3941 3.99021 20.2478 5.41303L21.5 7.5H2.5Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
        <path d="M12 7.5V2.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
        <path d="M6 18H11M6 15H9" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
      </svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.9999 10.5V9.99995C18.9999 6.22876 18.9999 4.34311 17.8283 3.17154C16.6568 2 14.7712 2 11 2C7.22883 2 5.3432 2.00006 4.17163 3.17159C3.00009 4.34315 3.00007 6.22872 3.00004 9.99988L3 14.5C2.99997 17.7874 2.99996 19.4312 3.90788 20.5375C4.07412 20.7401 4.25986 20.9258 4.46242 21.0921C5.56877 22 7.21249 22 10.4999 22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
        <path d="M7 7H15M7 11H11" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
        <path d="M18 18.5L16.5 17.95V15.5M12 17.5C12 19.9853 14.0147 22 16.5 22C18.9853 22 21 19.9853 21 17.5C21 15.0147 18.9853 13 16.5 13C14.0147 13 12 15.0147 12 17.5Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
      </svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.1977 8H10.8023C7.35836 8 5.03641 11.5806 6.39304 14.7994C6.58202 15.2477 7.0156 15.5385 7.49535 15.5385H8.33892C8.62326 15.5385 8.87111 15.7352 8.94007 16.0157L10.0261 20.4328C10.2525 21.3539 11.0663 22 12 22C12.9337 22 13.7475 21.3539 13.9739 20.4328L15.0599 16.0157C15.1289 15.7352 15.3767 15.5385 15.6611 15.5385H16.5047C16.9844 15.5385 17.418 15.2477 17.607 14.7994C18.9636 11.5806 16.6416 8 13.1977 8Z" stroke="#3A6EA5" stroke-width="1.5"/>
        <circle cx="12" cy="5" r="3" stroke="#3A6EA5" stroke-width="1.5"/>
      </svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 11V14.9937C3 17.8256 3 19.2415 3.87868 20.1212C4.75736 21.001 6.17157 21.001 9 21.001H11" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
        <path d="M17.5 15.3333L17.5 14M17.5 15.3333C16.5613 15.3333 15.7377 15.8338 15.2737 16.5865M17.5 15.3333C18.4387 15.3333 19.2623 15.8338 19.7263 16.5865M17.5 22L17.5 20.6667M17.5 20.6667C16.5613 20.6667 15.7377 20.1662 15.2737 19.4135M17.5 20.6667C18.4387 20.6667 19.2623 20.1662 19.7263 19.4135M14 20.2222L15.2737 19.4135M21 15.7778L19.7263 16.5865M14 15.7778L15.2737 16.5865M21 20.2222L19.7263 19.4135M15.2737 19.4135C15.0211 19.0037 14.875 18.5192 14.875 18C14.875 17.4808 15.0211 16.9963 15.2737 16.5865M19.7263 16.5865C19.9789 16.9963 20.125 17.4808 20.125 18C20.125 18.5192 19.9789 19.0037 19.7263 19.4135" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
        <path d="M6.1469 2.03178L17.7928 2.00269C18.2006 1.97589 19.0218 2.14491 19.5942 2.70195C19.9859 3.08311 20.0394 3.6821 20.1003 4.23953C20.2055 5.20155 20.5256 6.12977 21.2938 7.11505C22.4077 8.54376 22.0067 9.84365 21.3818 10.4292C20.757 11.0147 19.5115 11.9282 18.0633 11.3305C16.6652 10.7536 16.1921 9.91392 16.0361 8.47499C15.7688 9.63286 14.6356 10.9481 13.3129 11.3155C11.9926 11.6822 9.02958 11.6822 7.98772 8.47499C7.98772 9.75141 6.9659 11.5676 4.86569 11.5198C4.20448 11.4592 2.93635 11.0989 2.43778 10.1765C1.83705 9.06512 1.757 8.58821 2.82231 6.98285C3.88762 5.37749 3.96307 4.52334 3.96307 3.93744C3.96307 3.28234 4.40873 1.94224 6.1469 2.03178Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#3A6EA5"/>
      </svg>`
    ];
    const navItems = ["Dashboard", "Report", "Menu", "Inventory", "Transaction History", "User", "Store Setup"];
    // Makes the navigation item collapsible. Adds an arrow beside the text
    // 0 = No
    // 1 = Yes
    const navItemCollapsible = [0, 0, 1, 0, 1, 0, 0];
    // If the navItemCollapsible is 0 leave it as empty array. Else fill values
    const navItemCollapsibleContent = [
      [],
      [],
      ["Food", "Category", "Variant"],
      [],
      ["Summary", "Sales Line", "Payment"],
      [],
      []
    ];
    navItems.forEach((item, index) => {
      const li = document.createElement("li");
      classes = ["flex", "flex-col", "justify-between", "p-[.5rem]", "text-xs", "cursor-pointer"];
      li.classList.add(...classes);
  
      // li.innerHTML = navItemSvg[index];
      const divIconText = document.createElement("div");
      classes = ["flex", "w-full", "gap-[.5rem]", "items-center"];
      divIconText.classList.add(...classes);
      divIconText.innerHTML = navItemSvg[index];
  
      const span = document.createElement("span");
      classes = ["font-medium", "text-primaryColor"];
      span.classList.add(...classes);
      span.textContent = item;
      const liId = (item).toLowerCase().replace(" ", "-");
      li.id = liId;
      divIconText.appendChild(span);
      // li.appendChild(span);

      li.appendChild(divIconText);

      if(navItemCollapsible[index] == 1){
        divIconText.innerHTML += `
          <svg class="ml-auto" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9" stroke="#3A6EA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `;
        
        const divCollapsibleMenu = document.createElement("div");
        classes = ["collapsible-content", "pl-[.8rem]"];
        divCollapsibleMenu.classList.add(...classes);
        divIconText.addEventListener("click", () => {
          if(divCollapsibleMenu.classList.contains("active")){
            divCollapsibleMenu.classList.remove("active");
            if(divIconText.lastElementChild instanceof SVGElement){
              const path = divIconText.lastElementChild.querySelectorAll("path");
              path[0].setAttribute("d", "M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9");
            }
          }else{
            divCollapsibleMenu.innerHTML = ""; // Reset inner HTML
            divCollapsibleMenu.classList.add("active"); 
            if(divIconText.lastElementChild instanceof SVGElement){
              const path = divIconText.lastElementChild.querySelectorAll("path");
              path[0].setAttribute("d", "M6 15L12 9L18 15"); 
            }

            const ulMenuCntr = document.createElement("ul");
            classes = ["flex", "flex-col", "gap-[.5rem]", "pt-[.5rem]"];
            ulMenuCntr.classList.add(...classes);

            navItemCollapsibleContent[index].forEach(menu => {
              const liMenuTxtCntr = document.createElement("li");
              classes = ["p-[.3rem]"];
              liMenuTxtCntr.classList.add(...classes);
              const spanCollabsible = document.createElement("span");
              classes = ["font-medium", "text-primaryColor"];
              spanCollabsible.classList.add(...classes);
              spanCollabsible.textContent = menu;
              liMenuTxtCntr.appendChild(spanCollabsible); 

              const pageText = menu.trim().toLowerCase();
              const pageRoute = pageText.replace(" ", "-"); 
              liMenuTxtCntr.addEventListener("click", () => navigate(pageRoute));
              const liMenuTxtCntrId = menu.toLowerCase().replace(" ", "-");
              liMenuTxtCntr.id = liMenuTxtCntrId;

              ulMenuCntr.appendChild(liMenuTxtCntr);
            });
            divCollapsibleMenu.appendChild(ulMenuCntr);
          }
        });

        li.appendChild(divCollapsibleMenu);
      }
      
      ulCntr.appendChild(li);
    });
  }
}