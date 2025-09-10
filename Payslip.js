document.addEventListener("DOMContentLoaded", function () {
    
    document.addEventListener("input", calculateTotals);

    // --- Pay Period: letters & digits only ---------------------------------
// const payPeriodInput = document.getElementById("payPeriod");
// payPeriodInput.addEventListener("input", function () {
//   // strip everything except A-Z, a-z, 0-9
//   this.value = this.value.replace(/[^a-zA-Z0-9]/g, "");
// });

// --- Paid Days: positive integers only ---------------------------------
const paidDaysInput = document.getElementById("paidDays");
paidDaysInput.addEventListener("input", function () {
  // keep digits only
  this.value = this.value.replace(/[^0-9]/g, "");

  // remove any leading zeros
  this.value = this.value.replace(/^0+/, "");

  // if user deleted everything, don't let it become '0'
  if (this.value === "") return;

  // force value to be ≥ 1
  if (parseInt(this.value, 10) < 1) this.value = "1";
});

     const employeeNameInput = document.getElementById("employeeName");
    employeeNameInput.addEventListener("input", function () {
        this.value = this.value.replace(/[^a-zA-Z\s]/g, '');
    });

    // Add validation for Employee ID: numbers only
    const employeeIdInput = document.getElementById("employeeId");
    employeeIdInput.addEventListener("input", function () {
        this.value = this.value.replace(/[^0-9]/g, '');
    });

    //Add validation for payperiod, paid days, and loss of pay days: numbers only
const fieldsToValidate = ["payPeriod", "paidDays", "lossDays"];

fieldsToValidate.forEach(function (id) {
    const input = document.getElementById(id);

    input.addEventListener("input", function () {
        let sanitizedValue = this.value.replace(/[^0-9]/g, '');
        let numericValue = parseInt(sanitizedValue, 10);

        if (isNaN(numericValue) || numericValue < 0 || numericValue > 31) {
            numericValue = 0;
        }

        this.value = numericValue.toString();
    });
});
    // ... your remaining code ...

    const form = document.getElementById("payslipForm");
   const logoInput = document.getElementById("logoInput");
   const logoPreview  = document.getElementById("logoPreview");
logoInput.addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (!file) return;                     // no file selected

    /* ---- 1. block non-image files (e.g. PDF) ---- */
    if (!file.type.startsWith("image/")) {
        alert("Please upload an image file (jpg, png). PDF files are not allowed.");
        logoInput.value   = "";            // reset the input
        logoPreview.src   = "";            // clear preview
        logoPreview.style.display = "none";
        return;
    }

    /* ---- 2. show the preview and keep it for printing ---- */
    const reader = new FileReader();
    reader.onload = function (ev) {
        logoPreview.src         = ev.target.result;  // preview on screen
        logoPreview.style.display = "block";         // make sure it’s visible
    };
    reader.readAsDataURL(file);          // convert file → data-URL
});


    // === Add dynamic Earning row ===
document.getElementById("addEarningRow").addEventListener("click", function (e) {
    e.preventDefault();
    const container = document.getElementById("earningsContainer");
    const row = document.createElement("div");
    row.className = "earning-row";
    row.style.cssText = "display: flex; align-items: center; gap: 10px; margin-bottom: 8px;";
    row.innerHTML = `
        <label class="Heading2" contenteditable="true" style="flex: 1; border: none; outline: none; background: transparent;"><input type="text" placeholder="New Earning"   style="flex: 1; margin-top: 3px;"></label>
        <input type="number"  placeholder="Enter Amount" class="earning-amount" style="flex: 1;">
        <button class="removeRowBtn" style="background: red; color: white; border: none; padding: 4px 8px; cursor: pointer;">❌</button>
    `;
    container.appendChild(row);

    // Restrict label contenteditable input to alphabets and spaces only
    // const label = row.querySelector("label");
    // label.addEventListener("input", function () {
    //     this.textContent = this.textContent.replace(/[^a-zA-Z\s]/g, '');
    // });

    calculateTotals();
});


    // === Add dynamic Deduction row ===
  document.getElementById("addDeductionRow").addEventListener("click", function (e) {
    e.preventDefault();
    const container = document.getElementById("deductionsContainer");
    const row = document.createElement("div");
    row.className = "deduction-row";
    row.style.cssText = "display: flex; align-items: center; gap: 10px; margin-bottom: 8px;";
    row.innerHTML = `
        <label class="Heading2" contenteditable="true" style="flex: 1; border: none; outline: none; background: transparent;"><input type="text" placeholder="New Deduction"   style="flex: 1; margin-top: 3px;"></label>
        <input type="number"  placeholder="Enter Amount" class="deduction-amount"  style="flex: 1;">
        <button class="removeRowBtn" style="background: red; color: white; border: none; padding: 4px 8px; cursor: pointer;">❌</button>
    `;
    container.appendChild(row);

    // Select the newly created label inside the row
    // const label = row.querySelector("label");

    // Add input listener to restrict to alphabets and spaces only
    label.addEventListener("input", function () {
        this.textContent = this.textContent.replace(/[^a-zA-Z\s]/g, '');
    });

    calculateTotals();
});


    // === Add dynamic Employee Summary field ===
   // === Add dynamic Employee Summary field ===
document.getElementById("addSummaryField").addEventListener("click", function (e) {
    e.preventDefault();
    const container = document.querySelector(".employee-section");

    const wrapper = document.createElement("div");
    // ⬇️  ADD the extra class "custom-field"
wrapper.classList.add("form-group", "custom-field");
wrapper.style.display = "flex";
wrapper.style.alignItems = "center";
wrapper.style.gap = "2px";
wrapper.style.marginTop = "0px";

// Input field for user to define their own label + value input + remove button
wrapper.innerHTML = `
  <input type="text" class="custom-label-input" placeholder="Field Label" 
         style="width: 150px; font-weight: bold; padding: 5px;  " />

  <input type="text" class="custom-summary-value" placeholder="Value" 
         style="flex: 1; padding: 5px; margin-left: 7px;  " />

  <button type="button" class="removeFieldBtn" 
          style="background: red; color: white; border: none; padding: 4px 10px; cursor: pointer;  ">X</button>
`;

    container.insertBefore(wrapper, document.getElementById("addSummaryField"));

    // (rest of listener unchanged)



    // Get the newly created label element
    const label = wrapper.querySelector("label");

    // Add input event listener to restrict to alphabets only
    label.addEventListener("input", function () {
        // Replace any non-alphabet characters
        this.textContent = this.textContent.replace(/[^a-zA-Z\s]/g, '');
    });
});


    // === Remove custom summary field ===
    document.querySelector(".employee-section").addEventListener("click", function (e) {
        if (e.target.classList.contains("removeFieldBtn")) {
            e.target.closest(".form-group").remove();
        }
    });
 document.getElementById("earningsContainer").addEventListener("click", function (e) {
    if (e.target.classList.contains("removeRowBtn")) {
        e.target.closest(".earning-row").remove();
        calculateTotals();
    }
});

 document.getElementById("deductionsContainer").addEventListener("click", function (e) {
    if (e.target.classList.contains("removeRowBtn")) {
        e.target.closest(".deduction-row").remove();
        calculateTotals();
    }
});

    // === Calculate totals and update all display fields ===
   function calculateTotals() {
  let totalEarnings   = 0;
  let totalDeductions = 0;

  document.querySelectorAll(".earning-amount").forEach(input => {
    const val = parseFloat(input.value);
    if (!isNaN(val)) totalEarnings += val;
  });

  document.querySelectorAll(".deduction-amount").forEach(input => {
    const val = parseFloat(input.value);
    if (!isNaN(val)) totalDeductions += val;
  });

  const netPay = totalEarnings - totalDeductions;

  /* ─── Update every total display ───────────────────── */
  // cards (inside each half-section)
  document.getElementById("onlyEarnings").textContent   = `₹ ${totalEarnings.toFixed(2)}`;
  document.getElementById("onlyDeduction").textContent  = `₹ ${totalDeductions.toFixed(2)}`;

  // summary block at the bottom
  document.getElementById("displayTotalEarning").textContent  = `₹ ${netPay.toFixed(2)}`;
  document.getElementById("displayTotalDeduction").textContent = `₹ ${totalDeductions.toFixed(2)}`;
  document.getElementById("netPay").textContent               = `₹ ${netPay.toFixed(2)}`;
}


    // === Recalculate when values change ===
    document.addEventListener('input', function (e) {
        if (e.target.classList.contains('earning-amount') || e.target.classList.contains('deduction-amount')) {
            calculateTotals();
        }
    });

    // === Initial totals ===
    calculateTotals();

    // === Print handler ===
    function printPayslip() {
        calculateTotals();
        document.body.classList.add("print-mode");
        document.activeElement.blur();
        window.print();
        window.onafterprint = () => {
            document.body.classList.remove("print-mode");
        };
    }

    // === Prevent form submission and trigger print ===
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const requiredFields = [
        { id: "logoInput", name: "Company Logo" },
        { id: "companyName", name: "Company Name" },
        { id: "companyAddress", name: "Company Address" },
        { id: "employeeName", name: "Employee Name" },
        { id: "employeeId", name: "Employee ID" },
        { id: "payPeriod", name: "Pay Period" },
        { id: "paidDays", name: "Paid Days" },
        { id: "payDate", name: "Pay Date" },
        { id: "payMonth", name: "Payslip Month" }
    ];

    let valid = true;
    let firstInvalidField = null;

    for (const field of requiredFields) {
        const input = document.getElementById(field.id);
        if (!input || !input.value.trim()) {
            alert(`Please fill out the required field: ${field.name}`);
            if (!firstInvalidField) firstInvalidField = input;
            valid = false;
            break;
        }
    }

    // Ensure at least one earning or deduction is filled
    const hasEarning = [...document.querySelectorAll(".earning-amount")].some(
        input => parseFloat(input.value) > 0
    );
    const hasDeduction = [...document.querySelectorAll(".deduction-amount")].some(
        input => parseFloat(input.value) > 0
    );

    if (!hasEarning && !hasDeduction) {
        alert("Please enter at least one Earning or Deduction.");
        return;
    }

    if (!valid) {
        if (firstInvalidField) firstInvalidField.focus();
        return;
    }

    // If all is valid, print
    printPayslip();
});

 

    // === Print button click support ===
    const printBtn = document.getElementById("printBtn");
    if (printBtn) {
        printBtn.addEventListener("click", function (e) {
            e.preventDefault();
             printPayslip();
        });
    }

    
  const resetBtn = document.getElementById("resetBtn");
if (resetBtn) {
  resetBtn.addEventListener("click", function (e) {
    e.preventDefault();

    /* ---------- Earnings & deductions ---------- */
    document.querySelectorAll('#earningsContainer .earning-row').forEach((row, idx) => {
      if (idx > 1) row.remove();          // remove extra rows
      else row.querySelector('input').value = 0;  // clear default rows
    });

    document.querySelectorAll('#deductionsContainer .deduction-row').forEach((row, idx) => {
      if (idx > 1) row.remove();
      else row.querySelector('input').value = 0;
    });

    /* ---------- Employee block ---------- */
    /* ---------- Employee block ---------- */
// 1. Remove ONLY the custom fields you added dynamically
document.querySelectorAll('.employee-section .custom-field').forEach(el => el.remove());

// 2. Clear the default inputs (including payMonth)
[
  "employeeName", "employeeId", "payPeriod",
  "paidDays", "lossDays", "payDate", "payMonth"  // ⬅️ Added "payMonth"
].forEach(id => document.getElementById(id).value = "");

    /* ---------- Company + logo ---------- */
    document.getElementById("companyName").value   = "";
    document.getElementById("companyAddress").value = "";
    document.getElementById("logoPreview").src = "";
    logoInput.value = "";
    logoDataUrl = "";

    /* ---------- Totals ---------- */
    calculateTotals();          // recalc after clearing
    document.getElementById('onlyEarnings').textContent  = "₹ 0.00";
    document.getElementById('onlyDeduction').textContent = "₹ 0.00";
    document.getElementById('netPay').textContent        = "₹ 0.00";
    document.getElementById('displayTotalEarning').textContent   = "₹ 0.00";
    document.getElementById('displayTotalDeduction').textContent = "₹ 0.00";
  });
}


});
 