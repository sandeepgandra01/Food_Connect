import Swal from "sweetalert2";

const useToast = () => {

  const showToast = ({
    icon = "success",
    title = "",
    position = "top-end",
    timer = 2500
  }) => {

    Swal.fire({
      toast: true,
      position,
      icon,
      title,
      showConfirmButton: false,
      timer,
      timerProgressBar: true
    });

  };

  return { showToast };
};

export default useToast;