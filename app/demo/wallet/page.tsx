import { getWalletCss } from "@/features/wallet/walletCss";
import { WalletDemo } from "./WalletDemo";

/** Poket on its own, the wallet with no merchant ("Wallet only" in reference/poket-unified.html), with an empty body for now. */
export default function WalletDemoPage() {
  return <WalletDemo css={getWalletCss()} />;
}
