import React from "react";
import { useLanguage } from "../../../context/languageContext";

function StatementBar() {
  const { t } = useLanguage();
  return (
    <div className="statement-bar">
      <div className="container text-center">
        <p className="statement-line">{t("statementLine")}</p>
      </div>
    </div>
  );
}

export default StatementBar;
