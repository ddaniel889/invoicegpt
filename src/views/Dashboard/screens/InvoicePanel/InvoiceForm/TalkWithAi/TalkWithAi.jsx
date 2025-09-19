import { useTranslation } from "react-i18next";
import ChatView from "../../../../screens/ChatView/ChatView";

const TalkWithAi = ({ stateDoc }) => {
  const [t] = useTranslation("ChatView");


  return (
    <div>
      <ChatView typeChat={'docConfiguration'} />
    </div>
  );
};

export default TalkWithAi;
