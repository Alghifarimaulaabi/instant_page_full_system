// @ts-ignore midtrans-client does not provide complete built-in typescript declarations
import midtransClient from "midtrans-client";

export function getMidtransSnap() {
  const serverKey = process.env.MIDTRANS_SERVER_KEY || "";
  const clientKey = process.env.MIDTRANS_CLIENT_KEY || "";
  const isProduction = process.env.MIDTRANS_IS_PRODUCTION === "true";

  return new midtransClient.Snap({
    isProduction,
    serverKey,
    clientKey,
  });
}

export interface SnapTransactionItem {
  id: string;
  price: number;
  quantity: number;
  name: string;
}

export interface CreateSnapTransactionParams {
  orderId: string;
  amount: number;
  customerName?: string | null;
  customerEmail: string;
  itemDetails: SnapTransactionItem[];
}

export async function createSnapTransaction(params: CreateSnapTransactionParams): Promise<{
  snapToken: string;
  snapUrl: string;
}> {
  const snap = getMidtransSnap();

  const parameter = {
    transaction_details: {
      order_id: params.orderId,
      gross_amount: params.amount,
    },
    credit_card: {
      secure: true,
    },
    customer_details: {
      first_name: params.customerName || "Pelanggan",
      email: params.customerEmail,
    },
    item_details: params.itemDetails,
  };

  const transaction = await snap.createTransaction(parameter);
  return {
    snapToken: transaction.token,
    snapUrl: transaction.redirect_url,
  };
}
