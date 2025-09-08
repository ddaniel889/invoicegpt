import React from 'react';
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";
import styles from "../HelpCenter.module.css";
import TemplateArticleHelp from '../TemplateArticleHelp/TemplateArticleHelp';
import { useTranslation } from "react-i18next";
import { ReactComponent as Star } from "../../../assets/star-alt.svg";
import RedirectionCategoryHelp from '../RedirectionCategoryHelp';

export default function Subscription({ setSelectedCategory, articles, removeIds = false, registerSectionRef }) {
  const { t } = useTranslation(["helpPage", "ChatView"]);

  return (
    <div>
      <TemplateArticleHelp
        title={t('transactions')}
        Icon={Star}
        setSelectedCategory={setSelectedCategory}
        validate={false}
      />

      <div className={styles.SteepCategory}>
        <section>
          <h2>{t('suscription')}</h2>
          <p>{t('subscription_description')}</p>

          <h3
            {...(!removeIds && { id: "manage_from_settings_subscription" })}
            ref={(el) => registerSectionRef && registerSectionRef("manage_from_settings_subscription")(el)}
          >
            {t('manage_from_settings_subscription')}
          </h3>
          <ul>
            <span>{t('access_settings_subscription_to')}:</span>
            <li>{t('check_plan_status')}</li>
            <li>{t('review_limits_and_ia_token_usage')}</li>
            <li>{t('change_plan_or_cancel')}</li>
            <li>{t('manage_billing_and_payment_methods')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "plan_types" })}
          ref={(el) => registerSectionRef && registerSectionRef("plan_types")(el)}
        >
          <h3>{t('plan_types')}</h3>
          <p>{t('in_settings_subscription_you_can_manage')}</p>

          <h4 className={styles.textGray}>{t('business')}</h4>
          <div className={styles.inColumn}>
            <span><span className={styles.semibold}>{t('ideal_size')}:</span> {t('business_ideal_size')}</span>
            <span><span className={styles.semibold}>{t('typical_use')}:</span> {t('business_typical_use')}</span>
            <span><span className={styles.semibold}>{t('key_benefit')}:</span> {t('business_key_benefit')}</span>
          </div>

          <h4 className={styles.textGray}>{t('enterprise')}</h4>
          <div className={styles.inColumn}>
            <span><span className={styles.semibold}>{t('ideal_size')}:</span> {t('enterprise_ideal_size')}</span>
            <span><span className={styles.semibold}>{t('typical_use')}:</span> {t('enterprise_typical_use')}</span>
            <span><span className={styles.semibold}>{t('key_benefit')}:</span> {t('enterprise_key_benefit')}</span>
          </div>

          <h4 className={styles.textGray}>{t('corporation')}</h4>
          <div className={styles.inColumn}>
            <span><span className={styles.semibold}>{t('ideal_size')}:</span> {t('corporation_ideal_size')}</span>
            <span><span className={styles.semibold}>{t('typical_use')}:</span> {t('corporation_typical_use')}</span>
            <span><span className={styles.semibold}>{t('key_benefit')}:</span> {t('corporation_key_benefit')}</span>
            <div className={styles.card}>
              <GreenExclamationIcon />
              <div className={`${styles.cardContent} ${styles.inColumn}`}>
                <p>{t('each_plan_defines_limits')}</p>
              </div>
            </div>
          </div>

          <h4 className={styles.textGray}>{t('partners')}</h4>
          <div className={styles.inColumn}>
            <div>
              <div><span className={styles.semibold}>{t('ideal_size')}:</span> <span>{t('partners_ideal_size')}</span></div>
              <ul>
                <span><span className={styles.semibold}>{t('typical_use')}:</span></span>
                <li>{t('resell_under_own_brand')}</li>
                <li>{t('customize_for_specific_niches')}</li>
                <li>{t('integrate_with_own_or_client_systems')}</li>
              </ul>
            </div>
            <div><span className={styles.semibold}>{t('key_benefit')}:</span> <span>{t('partners_key_benefit')}</span></div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "ia_token_management" })}
          ref={(el) => registerSectionRef && registerSectionRef("ia_token_management")(el)}
        >
          <h3>{t('ia_token_management')}</h3>
          <ul>
            <p>{t('facturagpt_uses_ia_tokens')}</p>
            <span>{t('in_subscription_panel_you_can')}:</span>
            <li>{t('check_current_token_balance')}</li>
            <li>{t('view_token_consumption')}</li>
            <li>{t('add_more_tokens_if_needed')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "billing_and_payment_methods" })}
          ref={(el) => registerSectionRef && registerSectionRef("billing_and_payment_methods")(el)}
        >
          <h3>{t('billing_and_payment_methods')}</h3>
          <ul>
            <span>{t('from_subscription_you_can')}:</span>
            <li>{t('download_invoices')}</li>
            <li>{t('review_charges')}</li>
            <li>{t('change_payment_method')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "plan_changes_and_cancellations" })}
          ref={(el) => registerSectionRef && registerSectionRef("plan_changes_and_cancellations")(el)}
        >
          <h3>{t('plan_changes_and_cancellations')}</h3>
          <ul>
            <li>{t('upgrade_plan_anytime')}</li>
            <li>{t('cancel_plan_from_this_section')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "support_and_commercial_contact" })}
          ref={(el) => registerSectionRef && registerSectionRef("support_and_commercial_contact")(el)}
        >
          <h3>{t('support_and_commercial_contact')}</h3>
          <ul>
            <span>{t('for_questions_about_subscription')}:</span>
            <li>
              {t('contact_tech_support')}{' '}
              <a href="mailto:info@facturagpt.com">info@facturagpt.com</a>
            </li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "current_plan" })}
          ref={(el) => registerSectionRef && registerSectionRef("current_plan")(el)}
        >
          <h3>{t('current_plan')}</h3>
          <div className={styles.inColumn}>
            <span>{t('check_modify_expand_your_plan')}</span>
            <span><strong>{t('where_to_find_it')}</strong> {t('settings')} &gt; {t('get_plus')}</span>
          </div>
          <h3 className={styles.textGray}>{t('check_your_plan')}</h3>
          <ul>
            <li><span className={styles.semibold}>{t('last_billing')}:</span> {t('last_charge_date_with_history_option')}</li>
            <li><span className={styles.semibold}>{t('current_plan')}:</span> {t('shows_active_plan_and_limits')}</li>
            <li><span className={styles.semibold}>{t('billing_date')}:</span> {t('automatic_renewal_day_visible')}</li>
            <li><span className={styles.semibold}>{t('spending_limit')}:</span> {t('set_monthly_cap_to_avoid_overcosts')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "subscription_history" })}
          ref={(el) => registerSectionRef && registerSectionRef("subscription_history")(el)}
        >
          <h3>{t('subscription_history')}</h3>
          <ul>
            <span>{t('click_view_history_to_see_all_invoices')}</span>
            <li>{t('you_can_set_destination_folder_for_invoices')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={`${styles.cardContent} ${styles.inColumn}`}>
              <p>{t('if_vat_added_in_settings_account')}</p>
            </div>
          </div>
          <ul>
            <span>{t('in_each_record_you_can_access')}:</span>
            <li>{t('invoiced_amount')}</li>
            <li>{t('issue_date')}</li>
            <li>{t('payment_method_used')}</li>
            <li>{t('download_receipt_digital')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "spending_limit" })}
          ref={(el) => registerSectionRef && registerSectionRef("spending_limit")(el)}
        >
          <h3>{t('spending_limit')}</h3>
          <p>{t('consumption_in_facturagpt_calculated_by_pages')}</p>
          <ul>
            <span>{t('from_settings_subscription_you_can')}:</span>
            <li>{t('check_pages_used_in_real_time')}</li>
            <li>{t('set_additional_spending_limit')}</li>
          </ul>
          <p>{t('usage_limits_linked_to_plan')}</p>
          <ul>
            <li>{t('upgrade_plan_immediate_capacity_increase')}</li>
            <li>{t('automatic_renewal_next_cycle')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "invitation_codes" })}
          ref={(el) => registerSectionRef && registerSectionRef("invitation_codes")(el)}
        >
          <h3>{t('invitation_codes')}</h3>
          <ul>
            <span>{t('facturagpt_offers_referral_system')}</span>
            <li>{t('share_your_code_with_others')}</li>
            <li>{t('for_each_user_who_registers_and_pays')}:
              <ul>
                <li>{t('get_10_percent_discount_accumulable')}</li>
              </ul>
            </li>
            <li>{t('you_will_see')}:
              <ul>
                <li>{t('your_personal_code')}</li>
              </ul>
            </li>
          </ul>
          <span>{t('how_to_add_invitation_code')}</span>
        </section>

        <section
          {...(!removeIds && { id: "usage_tips" })}
          ref={(el) => registerSectionRef && registerSectionRef("usage_tips")(el)}
        >
          <h3>{t('usage_tips')}</h3>
          <ul>
            <li>{t('set_spending_limit_for_third_party_workspaces')}</li>
            <li>{t('review_processed_documents_periodically')}</li>
            <li>{t('use_invitation_code_to_reduce_monthly_cost')}</li>
            <li>{t('change_payment_method_before_card_expires')}</li>
            <li>{t('check_invoice_history_for_accounting')}</li>
            <li>{t('monetize_workspaces_bots_for_passive_income')}</li>
            <li>
              {t('access')}{' '}
              <a style={{ color: "#10A37F" }} href="#" target="_blank">
                {t('help_center_community')}
              </a> {t('to_learn_how_to_publish_monetize')}
            </li>
            <div className={styles.card}>
              <GreenExclamationIcon />
              <div className={`${styles.cardContent} ${styles.inColumn}`}>
                <p>{t('contact_sales_for_custom_setup')}</p>
              </div>
            </div>
          </ul>
        </section>
      </div>

      <div>
        <RedirectionCategoryHelp
          SelectedCategory={"subscription"}
          articles={articles}
        />
      </div>
    </div>
  );
}