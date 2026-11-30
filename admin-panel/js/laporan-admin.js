document.addEventListener("DOMContentLoaded", function() {
  var reportRows = document.querySelector("table tbody");
  var dateInput = document.getElementById("dateInput");
  var dateLabel = document.getElementById("dateLabel");
  var addBtn = document.getElementById("addReportBtn");
  var categoryPick = document.getElementById("categoryFilter");
  var searchInput = document.querySelector(".search-input");
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function showDate(dateText) {
    if (!dateText) return dateText;
    var parts = dateText.split("-");
    return parts[2] + " " + months[parseInt(parts[1], 10) - 1] + " " + parts[0];
  }

  function filterRows() {
    var searchWord = searchInput ? searchInput.value.toLowerCase() : "";
    var category = categoryPick ? categoryPick.value.toLowerCase() : "all";
    var date = dateInput ? dateInput.value : "";

    document.querySelectorAll("table tbody tr").forEach(function(row) {
      var rowDate = row.children[3].getAttribute("data-date");
      var rowCategory = row.children[2].textContent.toLowerCase();
      var rowText = row.textContent.toLowerCase();
      var showRow = rowText.includes(searchWord) && (category === "all" || rowCategory.includes(category)) && (!date || rowDate === date);
      row.style.display = showRow ? "" : "none";
    });
  }

  function addRowEvents(row) {
    var deleteBtn = row.querySelector(".delete-report-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", function() {
        var reportTitle = row.children[1].textContent;
        if (confirm('Delete report "' + reportTitle + '"?')) {
          row.remove();
        }
      });
    }

    var editBtn = row.querySelector(".edit-report-btn");
    if (editBtn) {
      editBtn.addEventListener("click", function(event) {
        event.preventDefault();
        var oldName = row.children[1].textContent;
        var newTitle = prompt("Edit report title:", oldName);
        if (newTitle === null) return;
        newTitle = newTitle.trim();
        if (!newTitle) {
          alert("Report title cannot be empty.");
          return;
        }
        row.children[1].textContent = newTitle;
        filterRows();
      });
    }
  }

  if (dateInput) {
    dateInput.addEventListener("change", function() {
      if (dateLabel) dateLabel.textContent = dateInput.value ? showDate(dateInput.value) : "Pick date";
      filterRows();
    });
  }

  if (categoryPick) categoryPick.addEventListener("change", filterRows);
  if (searchInput) searchInput.addEventListener("input", filterRows);

  if (addBtn && reportRows) {
    addBtn.addEventListener("click", function() {
      var title = prompt("New report title:");
      if (title === null) return;
      title = title.trim();
      if (!title) {
        alert("Report title cannot be empty.");
        return;
      }

      var category = prompt("Report category:");
      if (category === null) return;
      category = category.trim();
      if (!category) {
        alert("Category cannot be empty.");
        return;
      }

      var dateText = prompt("Report date (YYYY-MM-DD):");
      if (dateText === null) return;
      dateText = dateText.trim();
      var parts = dateText.split("-");
      if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
        alert("Enter date as YYYY-MM-DD.");
        return;
      }

      var row = document.createElement("tr");
      row.innerHTML = '<td></td><td></td><td></td><td data-date=""></td><td><span class="status draft">Draft</span></td><td><a href="#" class="action-link edit-report-btn">Edit</a> <button type="button" class="delete-report-btn">Delete</button></td>';
      row.children[0].textContent = reportRows.children.length + 1;
      row.children[1].textContent = title;
      row.children[2].textContent = category;
      row.children[3].setAttribute("data-date", dateText);
      row.children[3].textContent = showDate(dateText);
      reportRows.appendChild(row);
      addRowEvents(row);
      filterRows();
    });
  }

  document.querySelectorAll("table tbody tr").forEach(addRowEvents);
});
