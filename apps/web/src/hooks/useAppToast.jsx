import { Toast } from "@base-ui/react";

export function useAppToast() {
    const toastManager = Toast.useToastManager();

    return {
        success: (message) => {
            const toast = toastManager.add({
                title: message,
                type: "success"
            })

            return toast.id
        },

        error: (message) => {
            toastManager.add({
                title: message,
                type: "error"
            });
        },

        info: (message) => {
            toastManager.add({
                title: message,
                type : "info",
                timeout : "0"
            })
        },

        close: (id) => {
            toastManager.close(id)
        }
    }
}