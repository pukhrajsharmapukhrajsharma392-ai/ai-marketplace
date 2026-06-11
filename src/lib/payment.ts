// Stripe & Razorpay Integrations Client Helper with high-fidelity mock overlays for local testing
import { dbMock } from './db-mock';

interface CheckoutOptions {
  productId: string;
  amount: number;
  onSuccess?: (orderId: string) => void;
  onCancel?: () => void;
}

export const paymentService = {
  async triggerStripeCheckout({ productId, amount, onSuccess, onCancel }: CheckoutOptions): Promise<void> {
    console.log(`Initializing Stripe Checkout for Product ${productId} - Price: ₹${amount}`);
    
    // Create animated mock modal
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-50 bg-black/80 flex items-center justify-center backdrop-blur-md transition-opacity duration-300';
    overlay.innerHTML = `
      <div class="glass-card max-w-md w-full mx-4 p-8 text-center border-t-2 border-brand-primary animate-float">
        <div class="flex justify-center mb-6">
          <svg class="h-16 w-16 text-[#635BFF] animate-pulse" fill="currentColor" viewBox="0 0 24 24">
            <path d="M13.962 8.475l-2.822 5.86H16.1L10.038 24l2.822-5.86h-4.96L13.962 8.475M13.067 0L7 8.324h4.963l-2.822 5.86 6.062-9.664h-4.963L13.067 0z"/>
          </svg>
        </div>
        <h3 class="text-2xl font-bold mb-2 text-white">Stripe Checkout</h3>
        <p class="text-brand-gray text-sm mb-6">You are being redirected to Stripe secure portal to pay ₹${amount.toLocaleString('en-IN')}</p>
        
        <div class="space-y-3">
          <button id="stripe-success-btn" class="w-full bg-[#635BFF] hover:bg-[#5851f5] text-white py-3 rounded-lg font-medium transition-colors cursor-pointer">
            Simulate Successful Payment
          </button>
          <button id="stripe-cancel-btn" class="w-full bg-brand-darkgray hover:bg-slate-800 text-brand-gray py-2.5 rounded-lg text-sm transition-colors cursor-pointer">
            Cancel
          </button>
        </div>
      </div>
    `;
    
    document.body.appendChild(overlay);
    
    return new Promise((resolve) => {
      const successBtn = document.getElementById('stripe-success-btn');
      const cancelBtn = document.getElementById('stripe-cancel-btn');
      
      successBtn?.addEventListener('click', () => {
        document.body.removeChild(overlay);
        const order = dbMock.addOrder(productId, amount, 'stripe');
        if (onSuccess) onSuccess(order.id);
        resolve();
      });
      
      cancelBtn?.addEventListener('click', () => {
        document.body.removeChild(overlay);
        if (onCancel) onCancel();
        resolve();
      });
    });
  },

  async triggerRazorpayCheckout({ productId, amount, onSuccess, onCancel }: CheckoutOptions): Promise<void> {
    console.log(`Initializing Razorpay Checkout for Product ${productId} - Price: ₹${amount}`);
    
    // Create animated mock modal
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-50 bg-black/80 flex items-center justify-center backdrop-blur-md transition-opacity duration-300';
    overlay.innerHTML = `
      <div class="glass-card max-w-md w-full mx-4 p-8 text-center border-t-2 border-brand-accent animate-float">
        <div class="flex justify-center mb-6">
          <svg class="h-16 w-16 text-[#3399FF] animate-pulse" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
          </svg>
        </div>
        <h3 class="text-2xl font-bold mb-2 text-white">Razorpay Secure Checkout</h3>
        <p class="text-brand-gray text-sm mb-6">Complete your payment of ₹${amount.toLocaleString('en-IN')} via Razorpay UPI, Cards or Netbanking.</p>
        
        <div class="space-y-3">
          <button id="razorpay-success-btn" class="w-full bg-[#3399FF] hover:bg-[#2888e5] text-white py-3 rounded-lg font-medium transition-colors cursor-pointer">
            Simulate Razorpay Success
          </button>
          <button id="razorpay-cancel-btn" class="w-full bg-brand-darkgray hover:bg-slate-800 text-brand-gray py-2.5 rounded-lg text-sm transition-colors cursor-pointer">
            Cancel Payment
          </button>
        </div>
      </div>
    `;
    
    document.body.appendChild(overlay);
    
    return new Promise((resolve) => {
      const successBtn = document.getElementById('razorpay-success-btn');
      const cancelBtn = document.getElementById('razorpay-cancel-btn');
      
      successBtn?.addEventListener('click', () => {
        document.body.removeChild(overlay);
        const order = dbMock.addOrder(productId, amount, 'razorpay');
        if (onSuccess) onSuccess(order.id);
        resolve();
      });
      
      cancelBtn?.addEventListener('click', () => {
        document.body.removeChild(overlay);
        if (onCancel) onCancel();
        resolve();
      });
    });
  }
};
