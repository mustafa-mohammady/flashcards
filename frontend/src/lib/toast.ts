import Swal from "sweetalert2";

// A small message in the top-right corner that hides itself after 2.5 seconds
const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
});

export function showSuccess(message: string) {
  Toast.fire({ icon: "success", title: message });
}

export function showError(message: string) {
  Toast.fire({ icon: "error", title: message });
}
