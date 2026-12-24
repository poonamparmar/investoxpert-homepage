import Listing from "@/components/Listing";
export default function Developer() {
  return <Listing heading={<>About <em>ACE Group</em> India</>} intro="ACE Group is a developer of residential and commercial projects in Noida." resultTitle='12 results for "ACE Group India"'
    projects={[["Ace The Nest Noida", "₹55 Lakh*"], ["Ace Verde Greater Noida", "₹1.99 Cr*"], ["Ace Hanei Noida", "₹4.00 Cr*"], ["Ace Aqua Casa Noida", "₹52 Lakh*"]]} />;
}
