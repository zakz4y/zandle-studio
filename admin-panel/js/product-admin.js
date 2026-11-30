document.addEventListener("DOMContentLoaded", function() {
  var addProductBtn = document.getElementById("addProductBtn");
  var productGrid = document.querySelector(".product-grid");

  function addProductEvents(card) {
    var editBtn = card.querySelector(".edit-product-btn");
    var deleteBtn = card.querySelector(".delete-product-btn");

    if (editBtn) {
      editBtn.addEventListener("click", function() {
        var title = card.querySelector(".product-title");
        var oldName = title.textContent.trim();
        var newName = prompt("Product name:", oldName);
        if (newName === null) return;
        newName = newName.trim();
        if (!newName) {
          alert("Product name cannot be empty.");
          return;
        }
        title.textContent = newName;
      });
    }

    if (deleteBtn) {
      deleteBtn.addEventListener("click", function() {
        var name = card.querySelector(".product-title").textContent.trim();
        if (confirm('Delete product "' + name + '"?')) card.remove();
      });
    }
  }

  document.querySelectorAll(".product-card").forEach(addProductEvents);

  if (addProductBtn && productGrid) {
    addProductBtn.addEventListener("click", function() {
      var name = prompt("Product name:");
      if (name === null) return;
      name = name.trim();
      if (!name) {
        alert("Product name cannot be empty.");
        return;
      }
      var price = prompt("Product price:");
      if (price === null) return;
      price = price.trim();
      if (!price || isNaN(Number(price))) {
        alert("Enter a valid price.");
        return;
      }

      var card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = '<div class="product-body"><div><h2 class="product-title"></h2><p class="product-note"></p></div><div class="product-actions"><button type="button" class="product-action edit-product-btn">Edit</button><button type="button" class="product-action delete-product-btn">Delete</button></div></div>';
      card.querySelector(".product-title").textContent = name;
      card.querySelector(".product-note").textContent = "Rp " + Number(price).toLocaleString("id-ID");
      productGrid.appendChild(card);
      addProductEvents(card);
    });
  }

  var searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.addEventListener("input", function(event) {
      var word = event.target.value.toLowerCase();
      document.querySelectorAll(".product-card").forEach(function(card) {
        card.style.display = card.textContent.toLowerCase().includes(word) ? "" : "none";
      });
    });
  }
});
