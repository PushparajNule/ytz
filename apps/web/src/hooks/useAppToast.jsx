import { Toast } from "@base-ui/react";

export function useAppToast() {
    const toastManager = Toast.useToastManager();

    return {
        success: (message) => {
            toastManager.add({
                title: message,
                type: "success"
            });
        },

        error: (message) => {
            toastManager.add({
                title: message,
                type: "error"
            });
        }
    };
}