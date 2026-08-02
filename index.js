// ARRAY FOR PRODUCTS {#e06,53}

var groceryItems = [
  { product_id: 1,  product_name: "Dried Mangoes (200g)",                  category: "Snacks & Dried Goods",  product_price: 180, stock_quantity: 50 },
  { product_id: 2,  product_name: "Banana Chips (200g)",                   category: "Snacks & Dried Goods",  product_price: 120, stock_quantity: 60 },
  { product_id: 3,  product_name: "Tablea Chocolate (250g)",               category: "Snacks & Dried Goods",  product_price: 200, stock_quantity: 40 },
  { product_id: 4,  product_name: "Coconut Oil (500ml)",                   category: "Oils & Condiments",     product_price: 180, stock_quantity: 35 },
  { product_id: 5,  product_name: "Mango Jam (250g)",                      category: "Spreads & Preserves",   product_price: 160, stock_quantity: 30 },
  { product_id: 6,  product_name: "Peanut Brittle (200g)",                 category: "Snacks & Dried Goods",  product_price: 150, stock_quantity: 45 },
  { product_id: 7,  product_name: "Cashew Nuts (250g)",                    category: "Snacks & Dried Goods",  product_price: 280, stock_quantity: 25 },
  { product_id: 8,  product_name: "Philippine Coffee Beans (250g)",        category: "Beverages",             product_price: 320, stock_quantity: 20 },
  { product_id: 9,  product_name: "Native Vinegar (500ml)",                category: "Oils & Condiments",     product_price: 120, stock_quantity: 40 },
  { product_id: 10, product_name: "Philippine Honey (250ml)",              category: "Spreads & Preserves",   product_price: 250, stock_quantity: 20 },
  { product_id: 11, product_name: "Coconut Sugar (500g)",                  category: "Baking & Staples",      product_price: 180, stock_quantity: 30 },
  { product_id: 12, product_name: "Rice Crackers (200g)",                  category: "Snacks & Dried Goods",  product_price: 100, stock_quantity: 55 },
  { product_id: 13, product_name: "Salted Fish (Danggit, 250g)",           category: "Seafood",               product_price: 220, stock_quantity: 25 },
  { product_id: 14, product_name: "Longganisa (Frozen, 500g)",             category: "Frozen Foods",          product_price: 280, stock_quantity: 30 },
  { product_id: 15, product_name: "Tocino (Frozen, 500g)",                 category: "Frozen Foods",          product_price: 300, stock_quantity: 30 },
  { product_id: 16, product_name: "Chicharon (100g)",                      category: "Snacks & Dried Goods",  product_price: 120, stock_quantity: 50 },
  { product_id: 17, product_name: "Pandesal Pack (12 pcs)",                category: "Bread & Pastries",      product_price: 80,  stock_quantity: 40 },
  { product_id: 18, product_name: "Native Brown Rice (1kg)",               category: "Rice & Grains",         product_price: 90,  stock_quantity: 60 },
  { product_id: 19, product_name: "White Rice (1kg)",                      category: "Rice & Grains",         product_price: 70,  stock_quantity: 80 },
  { product_id: 20, product_name: "Corn Coffee (250g)",                    category: "Beverages",             product_price: 150, stock_quantity: 30 },
  { product_id: 21, product_name: "Coconut Water (1L)",                    category: "Beverages",             product_price: 100, stock_quantity: 45 },
  { product_id: 22, product_name: "Calamansi Juice (1L)",                  category: "Beverages",             product_price: 120, stock_quantity: 40 },
  { product_id: 23, product_name: "Guava Jelly (250g)",                    category: "Spreads & Preserves",   product_price: 160, stock_quantity: 25 },
  { product_id: 24, product_name: "Bagoong (250g)",                        category: "Oils & Condiments",     product_price: 90,  stock_quantity: 35 },
  { product_id: 25, product_name: "Fish Sauce (Patis, 500ml)",             category: "Oils & Condiments",     product_price: 110, stock_quantity: 50 },
  { product_id: 26, product_name: "Soy Sauce (500ml)",                     category: "Oils & Condiments",     product_price: 95,  stock_quantity: 55 },
  { product_id: 27, product_name: "Native Salt (250g)",                    category: "Baking & Staples",      product_price: 50,  stock_quantity: 70 },
  { product_id: 28, product_name: "Coconut Milk Powder (200g)",            category: "Baking & Staples",      product_price: 140, stock_quantity: 30 },
  { product_id: 29, product_name: "Instant Noodles (Pack of 6)",           category: "Rice & Grains",         product_price: 75,  stock_quantity: 80 },
  { product_id: 30, product_name: "Native Cheese (Kesong Puti, 250g)",     category: "Dairy & Eggs",          product_price: 180, stock_quantity: 15 },
  { product_id: 31, product_name: "Eggs (Dozen)",                          category: "Dairy & Eggs",          product_price: 90,  stock_quantity: 50 },
  { product_id: 32, product_name: "Fresh Tilapia (1kg)",                   category: "Seafood",               product_price: 160, stock_quantity: 20 },
  { product_id: 33, product_name: "Fresh Bangus (Milkfish, 1kg)",          category: "Seafood",               product_price: 180, stock_quantity: 20 },
  { product_id: 34, product_name: "Fresh Chicken (1kg)",                   category: "Fresh Meats",           product_price: 200, stock_quantity: 25 },
  { product_id: 35, product_name: "Fresh Pork (1kg)",                      category: "Fresh Meats",           product_price: 280, stock_quantity: 20 },
  { product_id: 36, product_name: "Fresh Beef (1kg)",                      category: "Fresh Meats",           product_price: 350, stock_quantity: 15 },
  { product_id: 37, product_name: "Native Vegetables Basket",              category: "Fruits & Vegetables",   product_price: 250, stock_quantity: 20 },
  { product_id: 38, product_name: "Bananas (1kg)",                         category: "Fruits & Vegetables",   product_price: 60,  stock_quantity: 60 },
  { product_id: 39, product_name: "Mangoes (1kg)",                         category: "Fruits & Vegetables",   product_price: 120, stock_quantity: 40 },
  { product_id: 40, product_name: "Papaya (1kg)",                          category: "Fruits & Vegetables",   product_price: 70,  stock_quantity: 35 },
  { product_id: 41, product_name: "Pineapple (Whole)",                     category: "Fruits & Vegetables",   product_price: 90,  stock_quantity: 30 },
  { product_id: 42, product_name: "Coconut (Whole)",                       category: "Fruits & Vegetables",   product_price: 50,  stock_quantity: 50 },
  { product_id: 43, product_name: "Native Peanuts (250g)",                 category: "Snacks & Dried Goods",  product_price: 100, stock_quantity: 40 },
  { product_id: 44, product_name: "Camote (Sweet Potato, 1kg)",            category: "Fruits & Vegetables",   product_price: 80,  stock_quantity: 40 },
  { product_id: 45, product_name: "Ube Halaya (250g)",                     category: "Desserts",              product_price: 180, stock_quantity: 25 },
  { product_id: 46, product_name: "Leche Flan (Whole)",                    category: "Desserts",              product_price: 250, stock_quantity: 15 },
  { product_id: 47, product_name: "Bibingka (Whole)",                      category: "Bread & Pastries",      product_price: 200, stock_quantity: 20 },
  { product_id: 48, product_name: "Puto (Dozen)",                          category: "Bread & Pastries",      product_price: 120, stock_quantity: 30 },
  { product_id: 49, product_name: "Kakanin Sampler Pack",                  category: "Desserts",              product_price: 300, stock_quantity: 20 },
  { product_id: 50, product_name: "Native Chocolate Drink (Sikwate, 250ml)", category: "Beverages",           product_price: 90,  stock_quantity: 35 }
];

// ==================== TRANSACTIONS & MULTI-ITEM ORDER STATE ====================
var transactions = [];
var transactionIdCounter = 1;

// Active multi-item order in cashier
var currentOrder = [];

// ==================== PRODUCT IMAGE CACHE ====================
var productImageCache = {};
var IMAGE_FOLDER = "product-images/";

// ==================== DOM REFERENCES ====================
var sidebar        = document.getElementById("sidebar");
var sidebarOverlay = document.getElementById("sidebar-overlay");
var sidebarToggle  = document.getElementById("sidebar-toggle");
var mainWrapper    = document.getElementById("main-wrapper");
var mainFooter     = document.getElementById("main-footer");
var navButtons     = document.querySelectorAll(".nav-btn");
var pageTitle      = document.getElementById("page-title");
var sidebarClock   = document.getElementById("sidebar-clock");
var sidebarDate    = document.getElementById("sidebar-date");
var topbarTxnCount = document.getElementById("topbar-txn-count");

// Sections
var sections = {
    dashboard: document.getElementById("section-dashboard"),
    catalog:   document.getElementById("section-catalog"),
    cashier:   document.getElementById("section-cashier"),
    history:   document.getElementById("section-history")
};

// Dashboard
var statTotalSales        = document.getElementById("stat-total-sales");
var statTotalTransactions = document.getElementById("stat-total-transactions");
var statTotalItems        = document.getElementById("stat-total-items");
var statBestSeller        = document.getElementById("stat-best-seller");
var statRemainingStock    = document.getElementById("stat-remaining-stock");
var recentTable           = document.getElementById("recent-table");
var recentTableBody       = document.getElementById("recent-table-body");
var dashboardEmpty        = document.getElementById("dashboard-empty");

// Catalog
var searchInput        = document.getElementById("search-input");
var priceMinInput      = document.getElementById("price-min");
var priceMaxInput      = document.getElementById("price-max");
var categoryFilter     = document.getElementById("category-filter");
var btnClearSearch     = document.getElementById("btn-clear-search");
var productGrid        = document.getElementById("product-grid");
var productListWrapper = document.getElementById("product-list-wrapper");
var productTableBody   = document.getElementById("product-table-body");
var viewGridBtn        = document.getElementById("view-grid-btn");
var viewListBtn        = document.getElementById("view-list-btn");

// Cashier Multi-Item Cart
var cashierSearch      = document.getElementById("cashier-search");
var cashierProductGrid = document.getElementById("cashier-product-grid");
var orderItemBadge     = document.getElementById("order-item-badge");
var orderItemsTable    = document.getElementById("order-items-table");
var orderItemsBody     = document.getElementById("order-items-body");
var noOrderItems       = document.getElementById("no-order-items");
var inputCustomer      = document.getElementById("input-customer");
var inputCashierName   = document.getElementById("input-cashier-name");
var displaySubtotal    = document.getElementById("display-subtotal");
var discountRow        = document.getElementById("discount-row");
var displayDiscount    = document.getElementById("display-discount");
var displayTotal       = document.getElementById("display-total");
var inputPayment       = document.getElementById("input-payment");
var displayChange      = document.getElementById("display-change");
var btnProcessSale     = document.getElementById("btn-process-sale");
var btnClearForm       = document.getElementById("btn-clear-form");
var cashierMessage     = document.getElementById("cashier-message");

// History
var transactionTable     = document.getElementById("transaction-table");
var transactionTableBody = document.getElementById("transaction-table-body");
var noTransactionsMsg    = document.getElementById("no-transactions-msg");

// Receipt
var receiptOverlay     = document.getElementById("receipt-overlay");
var receiptContent     = document.getElementById("receipt-content");
var btnCloseReceipt    = document.getElementById("btn-close-receipt");
var btnModalX          = document.getElementById("btn-modal-x");
var btnDownloadReceipt = document.getElementById("btn-download-receipt");
var selectDiscount     = document.getElementById("select-discount");
var displayDiscountLabel = document.getElementById("display-discount-label");
var currentReceiptTxn  = null;

// ==================== HELPER FUNCTIONS ====================

function formatCurrency(amount) {
    return "\u20B1" + amount.toFixed(2);
}

function formatDate(date) {
    var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var month   = months[date.getMonth()];
    var day     = date.getDate();
    var year    = date.getFullYear();
    var hours   = date.getHours();
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();
    var ampm    = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    if (hours === 0) hours = 12;
    var mm = minutes < 10 ? "0" + minutes : "" + minutes;
    var ss = seconds < 10 ? "0" + seconds : "" + seconds;
    return month + " " + day + ", " + year + " " + hours + ":" + mm + ":" + ss + " " + ampm;
}

function formatTimeOnly(date) {
    var hours   = date.getHours();
    var minutes = date.getMinutes();
    var ampm    = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    if (hours === 0) hours = 12;
    var mm = minutes < 10 ? "0" + minutes : "" + minutes;
    return hours + ":" + mm + " " + ampm;
}

function formatDateOnly(date) {
    var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    var days   = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    return days[date.getDay()] + ", " + months[date.getMonth()] + " " + date.getDate() + ", " + date.getFullYear();
}

function generateTransactionId() {
    var num = transactionIdCounter;
    var padded = "";
    if (num < 10)        padded = "000" + num;
    else if (num < 100)  padded = "00" + num;
    else if (num < 1000) padded = "0" + num;
    else                 padded = "" + num;
    transactionIdCounter = transactionIdCounter + 1;
    return "TXN-" + padded;
}

function findProductById(id) {
    for (var i = 0; i < groceryItems.length; i++) {
        if (groceryItems[i].product_id === id) return groceryItems[i];
    }
    return null;
}

function showMessage(text, type) {
    cashierMessage.textContent = text;
    cashierMessage.className = "message";
    if (type === "error") cashierMessage.classList.add("error");
    else if (type === "success") cashierMessage.classList.add("success");
    setTimeout(function () {
        cashierMessage.textContent = "";
        cashierMessage.className = "message";
    }, 5000);
}

// Product Image Loader with Smart Cache (Prevents repeated ERR_FILE_NOT_FOUND console errors)
function createProductImage(productId, cssClass) {
    function makePlaceholder() {
        var placeholder = document.createElement("div");
        placeholder.className = cssClass.replace("product-card-img", "product-card-img-placeholder").replace("table-product-img", "product-card-img-placeholder");
        if (cssClass.indexOf("table") !== -1) {
            placeholder.style.width = "36px";
            placeholder.style.height = "36px";
            placeholder.style.borderRadius = "6px";
            placeholder.style.fontSize = "0.75rem";
            placeholder.style.display = "inline-flex";
        }
        placeholder.textContent = "No Image";
        return placeholder;
    }

    if (productImageCache[productId] === "NONE") {
        return makePlaceholder();
    }
    if (productImageCache[productId] && productImageCache[productId] !== "NONE") {
        var cachedImg = document.createElement("img");
        cachedImg.className = cssClass;
        cachedImg.alt = "Product " + productId;
        cachedImg.src = productImageCache[productId];
        return cachedImg;
    }

    var img = document.createElement("img");
    img.className = cssClass;
    img.alt = "Product " + productId;

    var extensions = [".png", ".jpg", ".jpeg", ".webp"];
    var extIndex = 0;

    function tryLoad() {
        if (extIndex < extensions.length) {
            var currentExt = extensions[extIndex];
            extIndex++;
            img.src = IMAGE_FOLDER + productId + currentExt;
        } else {
            productImageCache[productId] = "NONE";
            var ph = makePlaceholder();
            if (img.parentNode) {
                img.parentNode.replaceChild(ph, img);
            }
        }
    }

    img.onerror = function () {
        tryLoad();
    };

    img.onload = function () {
        productImageCache[productId] = this.src;
    };

    tryLoad();
    return img;
}

// ==================== SIDEBAR NAVIGATION ====================

var sectionTitles = {
    dashboard: "Dashboard",
    catalog:   "Product Catalog",
    cashier:   "Cashier",
    history:   "Transaction History"
};

function switchSection(sectionName) {
    for (var key in sections) {
        sections[key].classList.remove("active");
    }
    if (sections[sectionName]) {
        sections[sectionName].classList.add("active");
    }

    for (var i = 0; i < navButtons.length; i++) {
        navButtons[i].classList.remove("active");
        if (navButtons[i].getAttribute("data-section") === sectionName) {
            navButtons[i].classList.add("active");
        }
    }

    pageTitle.textContent = sectionTitles[sectionName] || "Dashboard";

    if (window.innerWidth <= 768) {
        sidebar.classList.remove("mobile-open");
        if (sidebarOverlay) sidebarOverlay.classList.remove("active");
    }
}

// ==================== SIDEBAR CLOCK ====================
function updateClock() {
    var now = new Date();
    sidebarClock.textContent = formatTimeOnly(now);
    sidebarDate.textContent = formatDateOnly(now);
}

// ==================== CATEGORY DROPDOWN ====================
function populateCategories() {
    var cats = {};
    for (var i = 0; i < groceryItems.length; i++) {
        cats[groceryItems[i].category] = true;
    }
    var sorted = [];
    for (var cat in cats) {
        sorted.push(cat);
    }
    sorted.sort();
    for (var j = 0; j < sorted.length; j++) {
        var opt = document.createElement("option");
        opt.value = sorted[j];
        opt.textContent = sorted[j];
        categoryFilter.appendChild(opt);
    }
}

// ==================== FILTER LOGIC ====================
function getFilteredProducts(searchText, minPrice, maxPrice, category) {
    var filtered = [];
    for (var i = 0; i < groceryItems.length; i++) {
        var p = groceryItems[i];
        var matchName = true;
        var matchMin  = true;
        var matchMax  = true;
        var matchCat  = true;

        if (searchText && p.product_name.toLowerCase().indexOf(searchText.toLowerCase()) === -1) {
            matchName = false;
        }
        if (minPrice !== "" && !isNaN(parseFloat(minPrice)) && p.product_price < parseFloat(minPrice)) {
            matchMin = false;
        }
        if (maxPrice !== "" && !isNaN(parseFloat(maxPrice)) && p.product_price > parseFloat(maxPrice)) {
            matchMax = false;
        }
        if (category && p.category !== category) {
            matchCat = false;
        }

        if (matchName && matchMin && matchMax && matchCat) {
            filtered.push(p);
        }
    }
    return filtered;
}

function getCatalogFiltered() {
    return getFilteredProducts(
        searchInput.value.trim(),
        priceMinInput.value.trim(),
        priceMaxInput.value.trim(),
        categoryFilter.value
    );
}

// ==================== RENDER PRODUCT GRID ====================
function renderProductGrid(container, items, compact) {
    container.innerHTML = "";

    if (items.length === 0) {
        var emptyDiv = document.createElement("div");
        emptyDiv.className = "grid-empty";
        emptyDiv.textContent = "No products found.";
        container.appendChild(emptyDiv);
        return;
    }

    for (var i = 0; i < items.length; i++) {
        var p = items[i];
        var card = document.createElement("div");
        card.className = "product-card";
        if (p.stock_quantity === 0) card.classList.add("out-of-stock");
        card.setAttribute("data-id", p.product_id);

        var imgEl = createProductImage(p.product_id, "product-card-img");
        card.appendChild(imgEl);

        var body = document.createElement("div");
        body.className = "product-card-body";

        var nameSpan = document.createElement("span");
        nameSpan.className = "product-card-name";
        nameSpan.textContent = p.product_name;
        body.appendChild(nameSpan);

        if (!compact) {
            var catSpan = document.createElement("span");
            catSpan.className = "product-card-category";
            catSpan.textContent = p.category;
            body.appendChild(catSpan);
        }

        card.appendChild(body);

        var footer = document.createElement("div");
        footer.className = "product-card-footer";

        var priceSpan = document.createElement("span");
        priceSpan.className = "product-card-price";
        priceSpan.textContent = formatCurrency(p.product_price);
        footer.appendChild(priceSpan);

        var stockSpan = document.createElement("span");
        stockSpan.className = "product-card-stock";
        if (p.stock_quantity === 0) {
            stockSpan.textContent = "Out of Stock";
            stockSpan.classList.add("out");
        } else if (p.stock_quantity <= 10) {
            stockSpan.textContent = p.stock_quantity + " left";
            stockSpan.classList.add("low");
        } else {
            stockSpan.textContent = p.stock_quantity + " in stock";
        }
        footer.appendChild(stockSpan);

        card.appendChild(footer);

        card.addEventListener("click", function () {
            var pid = parseInt(this.getAttribute("data-id"));
            addProductToOrder(pid);
        });

        container.appendChild(card);
    }
}

// ==================== RENDER PRODUCT TABLE ====================
function renderProductTable(items) {
    productTableBody.innerHTML = "";

    if (items.length === 0) {
        var row = document.createElement("tr");
        var cell = document.createElement("td");
        cell.colSpan = 7;
        cell.style.textAlign = "center";
        cell.style.padding = "30px";
        cell.style.color = "#aaa";
        cell.style.fontStyle = "italic";
        cell.textContent = "No products found.";
        row.appendChild(cell);
        productTableBody.appendChild(row);
        return;
    }

    for (var i = 0; i < items.length; i++) {
        var p = items[i];
        var row = document.createElement("tr");

        var cellId = document.createElement("td");
        cellId.textContent = p.product_id;
        row.appendChild(cellId);

        var cellImg = document.createElement("td");
        var imgEl = createProductImage(p.product_id, "table-product-img");
        cellImg.appendChild(imgEl);
        row.appendChild(cellImg);

        var cellName = document.createElement("td");
        cellName.textContent = p.product_name;
        row.appendChild(cellName);

        var cellCat = document.createElement("td");
        cellCat.textContent = p.category;
        row.appendChild(cellCat);

        var cellPrice = document.createElement("td");
        cellPrice.textContent = formatCurrency(p.product_price);
        row.appendChild(cellPrice);

        var cellStock = document.createElement("td");
        if (p.stock_quantity === 0) {
            cellStock.textContent = "Out of Stock";
            cellStock.className = "stock-out";
        } else if (p.stock_quantity <= 10) {
            cellStock.textContent = p.stock_quantity;
            cellStock.className = "stock-low";
        } else {
            cellStock.textContent = p.stock_quantity;
        }
        row.appendChild(cellStock);

        var cellAction = document.createElement("td");
        var btn = document.createElement("button");
        btn.className = "btn-select";
        btn.textContent = "+ Add to Order";
        btn.setAttribute("data-id", p.product_id);
        if (p.stock_quantity === 0) btn.disabled = true;
        btn.addEventListener("click", function () {
            var pid = parseInt(this.getAttribute("data-id"));
            addProductToOrder(pid);
        });
        cellAction.appendChild(btn);
        row.appendChild(cellAction);

        productTableBody.appendChild(row);
    }
}

// ==================== RENDER CATALOG ====================
function renderCatalog() {
    var items = getCatalogFiltered();
    renderProductGrid(productGrid, items, false);
    renderProductTable(items);
}

// ==================== RENDER CASHIER PRODUCTS ====================
function renderCashierProducts() {
    var searchText = cashierSearch.value.trim();
    var items = getFilteredProducts(searchText, "", "", "");
    renderProductGrid(cashierProductGrid, items, true);
}

// ==================== MULTI-ITEM CASHIERING CART ====================

function addProductToOrder(productId) {
    var product = findProductById(productId);
    if (product === null) {
        showMessage("Product not found.", "error");
        return;
    }

    if (product.stock_quantity <= 0) {
        showMessage("Cannot add! " + product.product_name + " is out of stock.", "error");
        return;
    }

    switchSection("cashier");

    var existingIndex = -1;
    for (var i = 0; i < currentOrder.length; i++) {
        if (currentOrder[i].product_id === productId) {
            existingIndex = i;
            break;
        }
    }

    if (existingIndex !== -1) {
        var currentQty = currentOrder[existingIndex].quantity;
        if (currentQty + 1 > product.stock_quantity) {
            showMessage("Cannot add more! Reached available stock limit (" + product.stock_quantity + ").", "error");
            return;
        }
        currentOrder[existingIndex].quantity = currentQty + 1;
    } else {
        currentOrder.push({
            product_id:   product.product_id,
            product_name: product.product_name,
            unit_price:   product.product_price,
            quantity:      1
        });
    }

    renderCurrentOrder();
    calculateTotals();
    showMessage("Added: " + product.product_name, "success");
}

function updateItemQuantity(productId, delta) {
    var product = findProductById(productId);
    if (product === null) return;

    for (var i = 0; i < currentOrder.length; i++) {
        if (currentOrder[i].product_id === productId) {
            var newQty = currentOrder[i].quantity + delta;
            if (newQty <= 0) {
                currentOrder.splice(i, 1);
            } else if (newQty > product.stock_quantity) {
                showMessage("Stock limit reached! Only " + product.stock_quantity + " in stock.", "error");
                return;
            } else {
                currentOrder[i].quantity = newQty;
            }
            break;
        }
    }

    renderCurrentOrder();
    calculateTotals();
}

function removeItemFromOrder(productId) {
    for (var i = 0; i < currentOrder.length; i++) {
        if (currentOrder[i].product_id === productId) {
            currentOrder.splice(i, 1);
            break;
        }
    }
    renderCurrentOrder();
    calculateTotals();
}

function renderCurrentOrder() {
    orderItemsBody.innerHTML = "";

    var totalQty = 0;
    for (var k = 0; k < currentOrder.length; k++) {
        totalQty += currentOrder[k].quantity;
    }

    orderItemBadge.textContent = totalQty + " item" + (totalQty !== 1 ? "s" : "");

    if (currentOrder.length === 0) {
        orderItemsTable.style.display = "none";
        noOrderItems.style.display    = "block";
        return;
    }

    orderItemsTable.style.display = "table";
    noOrderItems.style.display    = "none";

    for (var i = 0; i < currentOrder.length; i++) {
        var item = currentOrder[i];
        var row = document.createElement("tr");

        var cellName = document.createElement("td");
        cellName.textContent = item.product_name;
        cellName.style.fontWeight = "600";
        row.appendChild(cellName);

        var cellPrice = document.createElement("td");
        cellPrice.textContent = formatCurrency(item.unit_price);
        row.appendChild(cellPrice);

        var cellQty = document.createElement("td");
        var qtyWrapper = document.createElement("div");
        qtyWrapper.className = "qty-control";

        var btnMinus = document.createElement("button");
        btnMinus.className = "btn-qty";
        btnMinus.textContent = "-";
        btnMinus.setAttribute("data-id", item.product_id);
        btnMinus.addEventListener("click", function () {
            var pid = parseInt(this.getAttribute("data-id"));
            updateItemQuantity(pid, -1);
        });

        var qtyVal = document.createElement("span");
        qtyVal.className = "qty-value";
        qtyVal.textContent = item.quantity;

        var btnPlus = document.createElement("button");
        btnPlus.className = "btn-qty";
        btnPlus.textContent = "+";
        btnPlus.setAttribute("data-id", item.product_id);
        btnPlus.addEventListener("click", function () {
            var pid = parseInt(this.getAttribute("data-id"));
            updateItemQuantity(pid, 1);
        });

        qtyWrapper.appendChild(btnMinus);
        qtyWrapper.appendChild(qtyVal);
        qtyWrapper.appendChild(btnPlus);
        cellQty.appendChild(qtyWrapper);
        row.appendChild(cellQty);

        var cellSubtotal = document.createElement("td");
        cellSubtotal.textContent = formatCurrency(item.unit_price * item.quantity);
        cellSubtotal.style.fontWeight = "700";
        row.appendChild(cellSubtotal);

        var cellRemove = document.createElement("td");
        var btnRemove = document.createElement("button");
        btnRemove.className = "btn-remove-item";
        btnRemove.innerHTML = "&times;";
        btnRemove.title = "Remove item";
        btnRemove.setAttribute("data-id", item.product_id);
        btnRemove.addEventListener("click", function () {
            var pid = parseInt(this.getAttribute("data-id"));
            removeItemFromOrder(pid);
        });
        cellRemove.appendChild(btnRemove);
        row.appendChild(cellRemove);

        orderItemsBody.appendChild(row);
    }
}

// ==================== DISCOUNT HELPER ====================
function getDiscountInfo(subtotal) {
    var discType = selectDiscount ? selectDiscount.value : "none";
    var discountPercent = 0;
    var label = "Discount";

    if (discType === "senior") {
        discountPercent = 0.20;
        label = "Senior Citizen (20%)";
    } else if (discType === "pwd") {
        discountPercent = 0.20;
        label = "PWD (20%)";
    } else if (discType === "auto") {
        if (subtotal >= 10000) {
            discountPercent = 0.10;
            label = "Bulk Order (10%)";
        }
    } else if (subtotal >= 10000) {
        discountPercent = 0.10;
        label = "Bulk Order (10%)";
    }

    var amount = subtotal * discountPercent;
    return {
        percent: discountPercent,
        amount: amount,
        label: label
    };
}

// ==================== CALCULATE TOTALS ====================
function calculateTotals() {
    if (currentOrder.length === 0) {
        displaySubtotal.textContent = "\u20B10.00";
        displayDiscount.textContent = "-\u20B10.00";
        displayTotal.textContent    = "\u20B10.00";
        displayChange.textContent   = "\u20B10.00";
        discountRow.style.display   = "none";
        return;
    }

    var subtotal = 0;
    for (var i = 0; i < currentOrder.length; i++) {
        subtotal += currentOrder[i].unit_price * currentOrder[i].quantity;
    }

    var discInfo = getDiscountInfo(subtotal);
    var discount = discInfo.amount;
    var total    = subtotal - discount;

    if (discount > 0) {
        discountRow.style.display = "flex";
        if (displayDiscountLabel) displayDiscountLabel.textContent = discInfo.label;
        displayDiscount.textContent = "-" + formatCurrency(discount);
    } else {
        discountRow.style.display = "none";
    }

    displaySubtotal.textContent = formatCurrency(subtotal);
    displayTotal.textContent    = formatCurrency(total);

    var payment = parseFloat(inputPayment.value);
    if (!isNaN(payment) && payment > 0) {
        var change = payment - total;
        if (change >= 0) {
            displayChange.textContent = formatCurrency(change);
        } else {
            displayChange.textContent = "Insufficient";
        }
    } else {
        displayChange.textContent = "\u20B10.00";
    }
}

// ==================== PROCESS SALE ====================
function processSale() {
    if (currentOrder.length === 0) {
        showMessage("Please add at least one product to the order.", "error");
        return;
    }

    for (var i = 0; i < currentOrder.length; i++) {
        var item = currentOrder[i];
        var p = findProductById(item.product_id);
        if (p === null) {
            showMessage("Error: Product ID " + item.product_id + " not found.", "error");
            return;
        }
        if (item.quantity > p.stock_quantity) {
            showMessage("Insufficient stock for " + p.product_name + "! Only " + p.stock_quantity + " left.", "error");
            return;
        }
    }

    var subtotal = 0;
    var totalItemsCount = 0;
    for (var j = 0; j < currentOrder.length; j++) {
        subtotal += currentOrder[j].unit_price * currentOrder[j].quantity;
        totalItemsCount += currentOrder[j].quantity;
    }

    var discInfo = getDiscountInfo(subtotal);
    var discount = discInfo.amount;
    var total    = subtotal - discount;

    var payment = parseFloat(inputPayment.value);
    if (isNaN(payment) || payment <= 0) {
        showMessage("Please enter a valid payment amount.", "error");
        return;
    }

    if (payment < total) {
        showMessage("Insufficient payment! Total due is " + formatCurrency(total) + ".", "error");
        return;
    }

    var change = payment - total;

    var customerName = inputCustomer.value.trim();
    if (customerName === "") customerName = "Walk-in Customer";

    var cashierName = (inputCashierName && inputCashierName.value.trim()) ? inputCashierName.value.trim() : "Ante";

    var purchasedItemsCopy = [];
    for (var k = 0; k < currentOrder.length; k++) {
        var ordItem = currentOrder[k];
        var prodObj = findProductById(ordItem.product_id);
        prodObj.stock_quantity = prodObj.stock_quantity - ordItem.quantity;

        purchasedItemsCopy.push({
            product_id:   ordItem.product_id,
            product_name: ordItem.product_name,
            unit_price:   ordItem.unit_price,
            quantity:      ordItem.quantity,
            subtotal:     ordItem.unit_price * ordItem.quantity
        });
    }

    var transaction = {
        transaction_id:    generateTransactionId(),
        date:              new Date(),
        cashier_name:      cashierName,
        customer_name:     customerName,
        items:             purchasedItemsCopy,
        total_items_count: totalItemsCount,
        subtotal:          subtotal,
        discount:          discount,
        discount_label:    discInfo.label,
        total:             total,
        amount_paid:       payment,
        change_given:      change
    };

    transactions.push(transaction);

    currentOrder = [];

    renderCatalog();
    renderCashierProducts();
    renderCurrentOrder();
    updateStatistics();
    renderTransactions();
    renderRecentTransactions();
    showReceipt(transaction);
    clearForm();

    showMessage("Transaction completed successfully!", "success");
}

// ==================== CLEAR FORM ====================
function clearForm() {
    currentOrder = [];
    if (selectDiscount) selectDiscount.value = "none";
    inputCustomer.value        = "";
    inputPayment.value         = "";
    displaySubtotal.textContent = "\u20B10.00";
    displayDiscount.textContent = "-\u20B10.00";
    displayTotal.textContent    = "\u20B10.00";
    displayChange.textContent   = "\u20B10.00";
    discountRow.style.display   = "none";
    cashierMessage.textContent  = "";
    cashierMessage.className    = "message";
    renderCurrentOrder();
}

// ==================== UPDATE STATISTICS ====================
function updateStatistics() {
    var totalSales        = 0;
    var totalTransactions = transactions.length;
    var totalItemsSold    = 0;
    var remainingStock    = 0;

    for (var i = 0; i < transactions.length; i++) {
        totalSales     += transactions[i].total;
        totalItemsSold += transactions[i].total_items_count;
    }

    for (var j = 0; j < groceryItems.length; j++) {
        remainingStock += groceryItems[j].stock_quantity;
    }

    var bestSellerName = "\u2014";
    if (transactions.length > 0) {
        var productSales = {};
        for (var k = 0; k < transactions.length; k++) {
            var txnItems = transactions[k].items;
            for (var m = 0; m < txnItems.length; m++) {
                var pName = txnItems[m].product_name;
                if (productSales[pName]) {
                    productSales[pName] += txnItems[m].quantity;
                } else {
                    productSales[pName] = txnItems[m].quantity;
                }
            }
        }
        var highestQty = 0;
        for (var productName in productSales) {
            if (productSales[productName] > highestQty) {
                highestQty     = productSales[productName];
                bestSellerName = productName;
            }
        }
    }

    statTotalSales.textContent        = formatCurrency(totalSales);
    statTotalTransactions.textContent = totalTransactions;
    statTotalItems.textContent        = totalItemsSold;
    statBestSeller.textContent        = bestSellerName;
    statRemainingStock.textContent    = remainingStock;
    topbarTxnCount.textContent        = totalTransactions + " transaction" + (totalTransactions !== 1 ? "s" : "") + " today";
}

// ==================== RENDER TRANSACTION HISTORY ====================
function renderTransactions() {
    transactionTableBody.innerHTML = "";

    if (transactions.length === 0) {
        transactionTable.style.display  = "none";
        noTransactionsMsg.style.display = "block";
        return;
    }

    transactionTable.style.display  = "table";
    noTransactionsMsg.style.display = "none";

    for (var i = transactions.length - 1; i >= 0; i--) {
        var txn = transactions[i];
        var row = document.createElement("tr");

        var itemsSummary = "";
        if (txn.items.length === 1) {
            itemsSummary = txn.items[0].product_name + " (x" + txn.items[0].quantity + ")";
        } else {
            itemsSummary = txn.items[0].product_name + " (x" + txn.items[0].quantity + ") + " + (txn.items.length - 1) + " more";
        }

        var cells = [
            txn.transaction_id,
            formatDate(txn.date),
            txn.cashier_name || "Ante",
            txn.customer_name,
            itemsSummary,
            txn.total_items_count,
            formatCurrency(txn.subtotal),
            txn.discount > 0 ? "-" + formatCurrency(txn.discount) : "\u2014",
            formatCurrency(txn.total),
            formatCurrency(txn.amount_paid),
            formatCurrency(txn.change_given)
        ];

        for (var c = 0; c < cells.length; c++) {
            var td = document.createElement("td");
            td.textContent = cells[c];
            if (c === 4) {
                var fullList = [];
                for (var n = 0; n < txn.items.length; n++) {
                    fullList.push(txn.items[n].product_name + " (x" + txn.items[n].quantity + ")");
                }
                td.title = fullList.join(", ");
            }
            if (c === 8) td.style.fontWeight = "700";
            row.appendChild(td);
        }

        transactionTableBody.appendChild(row);
    }
}

// ==================== RENDER RECENT TRANSACTIONS ====================
function renderRecentTransactions() {
    recentTableBody.innerHTML = "";

    if (transactions.length === 0) {
        recentTable.style.display  = "none";
        dashboardEmpty.style.display = "block";
        return;
    }

    recentTable.style.display  = "table";
    dashboardEmpty.style.display = "none";

    var count = transactions.length < 5 ? transactions.length : 5;
    for (var i = transactions.length - 1; i >= transactions.length - count; i--) {
        var txn = transactions[i];
        var row = document.createElement("tr");

        var itemsSummary = "";
        if (txn.items.length === 1) {
            itemsSummary = txn.items[0].product_name;
        } else {
            itemsSummary = txn.items[0].product_name + " +" + (txn.items.length - 1) + " more";
        }

        var cells = [
            txn.transaction_id,
            formatTimeOnly(txn.date),
            itemsSummary,
            txn.total_items_count,
            formatCurrency(txn.total)
        ];

        for (var c = 0; c < cells.length; c++) {
            var td = document.createElement("td");
            td.textContent = cells[c];
            row.appendChild(td);
        }

        recentTableBody.appendChild(row);
    }
}

// ==================== SHOW RECEIPT ====================
function showReceipt(txn) {
    currentReceiptTxn = txn;
    var html = "";

    html += '<img src="logo.png" alt="Logo" class="receipt-logo">';
    html += '<div class="receipt-header">';
    html += '  <h3>Tindahan ni Ante</h3>';
    html += '  <p>Mini Sari-Sari Store</p>';
    html += '  <p>Official Receipt</p>';
    html += '</div>';

    html += '<div class="receipt-details">';
    html += '  <div class="receipt-row"><span>Txn ID:</span><span>' + txn.transaction_id + '</span></div>';
    html += '  <div class="receipt-row"><span>Date:</span><span>' + formatDate(txn.date) + '</span></div>';
    html += '  <div class="receipt-row"><span>Cashier:</span><span>' + (txn.cashier_name || 'Ante') + '</span></div>';
    html += '  <div class="receipt-row"><span>Customer:</span><span>' + txn.customer_name + '</span></div>';
    html += '</div>';

    html += '<div class="receipt-details">';
    html += '  <div class="receipt-row" style="font-weight:700; border-bottom:1px solid #ddd; padding-bottom:4px; margin-bottom:4px;">';
    html += '    <span>Item Description</span><span>Total</span>';
    html += '  </div>';

    for (var i = 0; i < txn.items.length; i++) {
        var item = txn.items[i];
        html += '  <div style="margin-bottom:6px;">';
        html += '    <div class="receipt-row" style="font-weight:600;">';
        html += '      <span>' + item.product_name + '</span>';
        html += '      <span>' + formatCurrency(item.subtotal) + '</span>';
        html += '    </div>';
        html += '    <div class="receipt-row" style="font-size:0.74rem; color:#666;">';
        html += '      <span>' + item.quantity + ' x ' + formatCurrency(item.unit_price) + '</span>';
        html += '      <span></span>';
        html += '    </div>';
        html += '  </div>';
    }
    html += '</div>';

    html += '<div class="receipt-details">';
    html += '  <div class="receipt-row"><span>Subtotal:</span><span>' + formatCurrency(txn.subtotal) + '</span></div>';
    if (txn.discount > 0) {
        var discLabel = txn.discount_label || "Discount";
        html += '  <div class="receipt-row"><span>' + discLabel + ':</span><span>-' + formatCurrency(txn.discount) + '</span></div>';
    }
    html += '  <div class="receipt-row total-row"><span>TOTAL DUE:</span><span>' + formatCurrency(txn.total) + '</span></div>';
    html += '</div>';

    html += '<div class="receipt-details">';
    html += '  <div class="receipt-row"><span>Amount Paid:</span><span>' + formatCurrency(txn.amount_paid) + '</span></div>';
    html += '  <div class="receipt-row"><span>Change:</span><span>' + formatCurrency(txn.change_given) + '</span></div>';
    html += '</div>';

    html += '<div class="receipt-footer">';
    html += '  <p class="thank-you">Salamat po! Balik po kayo!</p>';
    html += '  <p>Thank you for shopping at Tindahan ni Ante.</p>';
    html += '  <p>This serves as your official receipt.</p>';
    html += '</div>';

    receiptContent.innerHTML     = html;
    receiptOverlay.style.display = "flex";
}

function closeReceipt() {
    receiptOverlay.style.display = "none";
    receiptContent.innerHTML     = "";
}

function downloadReceipt() {
    if (!currentReceiptTxn) return;
    var txn = currentReceiptTxn;
    var text = "";
    text += "========================================\n";
    text += "           Tindahan ni Ante             \n";
    text += "        Mini Sari-Sari Store            \n";
    text += "          OFFICIAL RECEIPT              \n";
    text += "========================================\n\n";
    text += "Transaction ID : " + txn.transaction_id + "\n";
    text += "Date           : " + formatDate(txn.date) + "\n";
    text += "Cashier        : " + (txn.cashier_name || "Ante") + "\n";
    text += "Customer       : " + txn.customer_name + "\n";
    text += "----------------------------------------\n";
    text += "Item Description          Qty     Total \n";
    text += "----------------------------------------\n";

    for (var i = 0; i < txn.items.length; i++) {
        var item = txn.items[i];
        var name = item.product_name;
        if (name.length > 24) name = name.substring(0, 21) + "...";
        while (name.length < 25) name += " ";
        var qtyStr = "x" + item.quantity;
        while (qtyStr.length < 5) qtyStr += " ";
        var priceStr = formatCurrency(item.subtotal);
        text += name + qtyStr + priceStr + "\n";
    }

    text += "----------------------------------------\n";
    text += "Subtotal       : " + formatCurrency(txn.subtotal) + "\n";
    if (txn.discount > 0) {
        var discLbl = txn.discount_label || "Discount";
        text += discLbl + " : -" + formatCurrency(txn.discount) + "\n";
    }
    text += "TOTAL DUE      : " + formatCurrency(txn.total) + "\n";
    text += "----------------------------------------\n";
    text += "Amount Paid    : " + formatCurrency(txn.amount_paid) + "\n";
    text += "Change         : " + formatCurrency(txn.change_given) + "\n";
    text += "========================================\n";
    text += "  Salamat po! Balik po kayo!\n";
    text += "Thank you for shopping at Tindahan ni Ante.\n";
    text += "========================================\n";

    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Receipt_" + txn.transaction_id + ".txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ==================== VIEW TOGGLE ====================
function showGridView() {
    productGrid.style.display        = "grid";
    productListWrapper.style.display = "none";
    viewGridBtn.classList.add("active");
    viewListBtn.classList.remove("active");
}

function showListView() {
    productGrid.style.display        = "none";
    productListWrapper.style.display = "block";
    viewGridBtn.classList.remove("active");
    viewListBtn.classList.add("active");
}

// ==================== CLEAR SEARCH ====================
function clearSearch() {
    searchInput.value    = "";
    priceMinInput.value  = "";
    priceMaxInput.value  = "";
    categoryFilter.value = "";
    renderCatalog();
}

// ==================== EVENT LISTENERS ====================

for (var i = 0; i < navButtons.length; i++) {
    navButtons[i].addEventListener("click", function () {
        var section = this.getAttribute("data-section");
        switchSection(section);
    });
}

sidebarToggle.addEventListener("click", function () {
    if (window.innerWidth <= 768) {
        sidebar.classList.toggle("mobile-open");
        if (sidebarOverlay) sidebarOverlay.classList.toggle("active");
    } else {
        sidebar.classList.toggle("collapsed");
        mainWrapper.classList.toggle("expanded");
    }
});

if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", function () {
        sidebar.classList.remove("mobile-open");
        sidebarOverlay.classList.remove("active");
    });
}

searchInput.addEventListener("input", renderCatalog);
priceMinInput.addEventListener("input", renderCatalog);
priceMaxInput.addEventListener("input", renderCatalog);
categoryFilter.addEventListener("change", renderCatalog);
btnClearSearch.addEventListener("click", clearSearch);

viewGridBtn.addEventListener("click", showGridView);
viewListBtn.addEventListener("click", showListView);

cashierSearch.addEventListener("input", renderCashierProducts);

if (selectDiscount) selectDiscount.addEventListener("change", calculateTotals);
inputPayment.addEventListener("input", calculateTotals);

btnProcessSale.addEventListener("click", processSale);
btnClearForm.addEventListener("click", clearForm);
btnCloseReceipt.addEventListener("click", closeReceipt);
if (btnModalX) btnModalX.addEventListener("click", closeReceipt);
if (btnDownloadReceipt) btnDownloadReceipt.addEventListener("click", downloadReceipt);

receiptOverlay.addEventListener("click", function (e) {
    if (e.target === receiptOverlay) closeReceipt();
});

// ==================== INITIALIZATION ====================
function init() {
    populateCategories();
    renderCatalog();
    renderCashierProducts();
    renderCurrentOrder();
    updateStatistics();
    renderTransactions();
    renderRecentTransactions();
    updateClock();
    setInterval(updateClock, 1000);
}

init();
