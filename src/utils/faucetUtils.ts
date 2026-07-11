import { PublicKey } from "@solana/web3.js";
import axios from "axios";

export const requestSolAirdrop = async (
    publicKey: PublicKey,
    amount: string,
    type: "DEVNET" | "TESTNET"
) => {
    let isSuccess = true;
    try {
        const { data } = await axios.post(`/api/v1/faucet`, {
            publicKey: publicKey.toBase58(),
            amount,
            type,
        });

        isSuccess = !!data.success;

    } catch (err) {
        isSuccess = false;
    }

    return ({ isSuccess });
}

export const submitAirdropRequest = async (type: "DEVNET" | "TESTNET", solAmount: string, solanaAddress: string) => {
    let publicKey = null;

    if (isNaN(parseFloat(solAmount))) {
        return { success: false };
    }


    try {
        publicKey = new PublicKey(solanaAddress);
        const { isSuccess } = await requestSolAirdrop(publicKey, solAmount, type);

        if (isSuccess) {
            return { success: true };
        } else {
            return { success: false };
        }


    } catch (err) {
        return { success: false };
    }

}
