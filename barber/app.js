(function () {
  var menuBtn = document.querySelector(".menu-btn");
  var panel = document.getElementById("mobilni-izbornik");
  var modal = document.getElementById("booking-modal");
  var form = document.getElementById("booking-form");
  var summary = document.getElementById("booking-summary");
  var toast = document.getElementById("toast");
  var dateInput = form ? form.querySelector('input[name="datum"]') : null;

  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function formatHrDate(iso) {
    var parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    return parts[2] + "." + parts[1] + "." + parts[0] + ".";
  }

  if (dateInput) dateInput.min = todayISO();

  if (menuBtn && panel) {
    menuBtn.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        panel.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function openModal() {
    if (!modal) return;
    modal.hidden = false;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    var first = modal.querySelector("select, input, button");
    if (first) first.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-booking]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      openModal();
    });
  });

  document.querySelectorAll("[data-close-booking]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeModal();
  });

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("show");
    window.setTimeout(function () {
      toast.classList.remove("show");
    }, 5200);
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var text =
        "Hvala, " + data.get("ime") + ". Zaprimili smo zahtjev: " +
        data.get("usluga") + " kod " + data.get("barber") + ", " +
        formatHrDate(data.get("datum")) + " u " + data.get("termin") +
        ". Javit ćemo se na " + data.get("mobitel") + " radi potvrde. Ovo je demo obrazac — termin se ne šalje u salon.";
      if (summary) {
        summary.hidden = false;
        summary.textContent = text;
        summary.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
      showToast("Zahtjev je zaprimljen. Potvrdu šaljemo na vaš mobitel.");
    });
  }
})();
