import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "../FirstSteeps/FirstSteeps.module.css";
import { ReactComponent as SettingGreenIcon } from "../../../assets/SettingGreenIcon.svg";
import { ReactComponent as SettingGrayIcon } from "../../../assets/SettingGrayIcon.svg";
import { ReactComponent as GrayDotsAppIcon } from "../../../assets/GrayDotsAppIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { useTranslation } from "react-i18next";
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";

const YourAccount = ({setSelectedCategory}) => {
  const { t } = useTranslation("helpPage");

  

  return (
    <div>
      <TemplateArticleHelp
           title={t("yourAccount")}
        Icon={SettingGreenIcon}
        setSelectedCategory={setSelectedCategory}
        validate={false}

      />
      <div className={styles.SteepCategory}>
  <section id="helpCenterAccount">
    <p>
      {t('your_account_description')}
    </p>

    <h3>{t('dashboard')}</h3>
    <p>{t('dashboard_description')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <ol className={styles.olstyle}>
      <li>{t('dashboard_navbar')}</li>
      <li>{t('dashboard_avatar_menu')}</li>
      <li>
        {t('shortcut')}: <kbd>Shift + Ctrl + H</kbd> ({t('or')} <kbd>⌘ + Ctrl + H</kbd> {t('on_mac')})
      </li>
    </ol>

    <p>{t('each_workspace_has_own_dashboard')}</p>

    <div className={styles.textGray}>{t('what_you_can_do_here')}</div>
    <ul>
      <li>{t('view_income_expenses_by_period')}</li>
      <li>{t('analyze_total_balance')}</li>
      <li>{t('control_storage_and_credits')}</li>
      <li>{t('review_monthly_consumption')}</li>
      <li>{t('estimate_pending_taxes')}</li>
      <li>{t('consult_income_expenses_categories')}</li>
      <li>{t('monitor_assets_contacts_documents')}</li>
      <li>{t('filter_by_status_period_category')}</li>
    </ul>

    <div className={styles.textGray}>{t('main_dashboard_sections')}</div>
    <ul>
      <li><strong>{t('storage')}</strong>: {t('storage_description')}</li>
      <li><strong>{t('total_billed')}</strong>: {t('total_billed_description')}</li>
      <li><strong>{t('total_expenses')}</strong>: {t('total_expenses_description')}</li>
      <li><strong>{t('total_balance')}</strong>: {t('total_balance_description')}</li>
      <li><strong>{t('tax_estimation')}</strong>: {t('tax_estimation_description')}</li>
      <li><strong>{t('income_expenses_trend')}</strong>: {t('income_expenses_trend_description')}</li>
      <li><strong>{t('credit_history')}</strong>: {t('credit_history_description')}</li>
      <li><strong>{t('categories')}</strong>: {t('categories_description')}</li>
      <li><strong>{t('documents')}</strong>: {t('documents_description')}</li>
      <li><strong>{t('contacts')}</strong>: {t('contacts_description')}</li>
      <li><strong>{t('assets')}</strong>: {t('assets_description')}</li>
    </ul>

    <div className={styles.textGray}>{t('usage_tips')}</div>
    <ul>
      <li>{t('review_dashboard_weekly')}</li>
      <li>{t('use_filters_for_precision')}</li>
      <li>{t('complement_with_chat_prompts')}</li>
      <li>{t('monitor_storage_and_consumption')}</li>
      <li>{t('delete_old_docs_or_upgrade_plan')}</li>
    </ul>
  </section>

  <section id="newsAndOpportunities">
    <h3>{t('news_and_opportunities')}</h3>
    <p>{t('news_and_opportunities_description')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <p>{t('click_news_on_top_nav')}</p>

    <div className={styles.textGray}>{t('configure_preferences')}</div>
    <p>{t('preferences_adapt_based_on')}</p>
    <ul>
      <li>{t('follow_topic_in_news_panel')}</li>
      <li>{t('manage_preferences_in_settings_general')}</li>
    </ul>

    <h4>{t('tabs_available')}</h4>
    <ul>
      <li>
        <strong>{t('news')}</strong>: {t('news_description')}
        <ul>
          <li>{t('auto_updated_results')}</li>
          <li>{t('filter_by_source_location_relevance_date')}</li>
          <li>{t('click_ia_button_for_more_context')}</li>
        </ul>
      </li>
      <li>
        <strong>{t('opportunities')}</strong>: {t('opportunities_description')}
      </li>
      <li>
        <strong>{t('images')}</strong>: {t('images_description')}
        <ul>
          <li>{t('search_filter_images')}</li>
          <li>{t('download_images_directly')}</li>
          <li>{t('modify_images_with_ia')}</li>
        </ul>
      </li>
      <li>
        <strong>{t('videos')}</strong>: {t('videos_description')}
        <ul>
          <li>{t('search_filter_videos')}</li>
          <li>{t('use_auto_transcription')}</li>
          <li>{t('discard_or_report_results')}</li>
        </ul>
      </li>
    </ul>
  </section>

  <section id="accessToSettings">
    <h3>{t('access_to_settings')}</h3>
    <ol className={styles.olstyle}>
      <li>{t('click_avatar_top_right')}</li>
      <li>{t('select_settings')}</li>
      <li>{t('access_all_sections')}</li>
    </ol>
    <p>
      {t('shortcut')}: <kbd>⌘ + S</kbd> ({t('mac')}) {t('or')} <kbd>Shift + Ctrl + S</kbd> ({t('windows')})
    </p>
  </section>

  <section id="generalSettings">
    <h3>{t('general_settings')}</h3>
    <p>{t('general_settings_description')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <p>{t('settings_general')}</p>

    <p>{t('customize_basic_preferences')}</p>

    <h4>{t('current_subscription')}</h4>
    <p>
      {t('view_or_upgrade_plan')}{' '}
      <a href="https://tudominio.com/ayuda/suscripcion" target="_blank">
        {t('help_center')} &gt; {t('help_center_subscription')}
      </a>
    </p>

    <h4>{t('color')}</h4>
    <p>{t('customize_interface_color')}</p>
    <p>{t('default_green_brand')}</p>

    <h4>{t('interface_language')}</h4>
    <ul>
      <li>Español</li>
      <li>English</li>
      <li>Português</li>
      <li>Italiano</li>
      <li>Français</li>
      <li>Deutsch</li>
    </ul>
    <p>{t('language_auto_detected')}</p>
    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>{t('language_per_user_note')}</p>
      </div>
    </div>

    <h4>{t('currencies_available')}</h4>
    <ul>
      <li>USD - US$</li>
      <li>EUR - €</li>
      <li>GBP - £</li>
      <li>AUD - A$</li>
      <li>CAD - CA$</li>
      <li>ILS - ₪</li>
      <li>BRL - R$</li>
      <li>HKD - HK$</li>
      <li>SEK - SEK</li>
      <li>NZD - NZ$</li>
      <li>SGD - SGD</li>
      <li>CHF - CHF</li>
      <li>ZAR - ZAR</li>
      <li>CNY - CN¥</li>
      <li>INR - ₹</li>
      <li>MYR - MYR</li>
      <li>MXN - MX$</li>
      <li>PKR - PKR</li>
      <li>PHP - ₱</li>
      <li>TWD - NT$</li>
      <li>THB - THB</li>
      <li>TRY - TRY</li>
      <li>AED - AED</li>
    </ul>

    <h4>{t('date_time_format')}</h4>
    <p>{t('available_date_formats')}:</p>
    <ul>
      <li>AAAA-MM-DD (ISO 8601)</li>
      <li>DD-MM-AAAA</li>
      <li>MM-DD-AAAA</li>
    </ul>
    <p>{t('available_time_formats')}:</p>
    <ul>
      <li>{t('am_pm_12_hours')}</li>
      <li>{t('24_hours')}</li>
    </ul>

    <h4>{t('dark_light_mode')}</h4>
    <ul>
      <li><strong>{t('light')}</strong>: {t('light_mode_description')}</li>
      <li><strong>{t('dark')}</strong>: {t('dark_mode_description')}</li>
    </ul>
    <p>
      {t('shortcut')}: <kbd>⌘ + J</kbd> ({t('mac')}) {t('or')} <kbd>Shift + Ctrl + J</kbd> ({t('windows')})
    </p>
  </section>

  <section id="qrCodes">
    <h3>{t('qr_codes')}</h3>
    <p>{t('customize_qr_for_brand')}</p>

    <ol className={styles.olstyle}>
      <li>
        <h4>{t('go_to_qr_section')}</h4>
        <p>{t('settings_account_qr')}</p>
      </li>
      <li>
        <h4>{t('configure_your_qr')}</h4>
        <ul>
          <li><strong>{t('name')}</strong>: {t('descriptive_name_for_design')}</li>
          <li><strong>{t('shape')}</strong>: {t('select_shape_for_pixels_corners')}</li>
          <li><strong>{t('color')}</strong>: {t('use_hex_codes_for_colors')}</li>
          <li><strong>{t('logo')}</strong>: {t('add_logo_center')}</li>
        </ul>
      </li>
      <li>
        <h4>{t('save_and_reuse_style')}</h4>
        <p>{t('select_saved_style_future_docs')}</p>
      </li>
    </ol>

    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>{t('qr_correction_level_recommendation')}</p>
      </div>
    </div>
  </section>

  <section id="accountProfile">
    <h3>{t('account_profile')}</h3>
    <p>{t('account_profile_description')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <p>{t('settings_account')}</p>

    <ul>
      <li><strong>{t('profile_photo')}</strong>: {t('click_to_upload_new')}</li>
      <li><strong>{t('full_name')}</strong>: {t('enter_name_for_docs')}</li>
      <li><strong>{t('phone')}</strong>: {t('optional_for_internal_comm')}</li>
      <li><strong>{t('payment_methods')}</strong>: {t('add_save_cards')}</li>
      <li><strong>{t('fiscal_address')}</strong>: {t('add_one_or_more_addresses')}</li>
      <li><strong>{t('fiscal_number')}</strong>: {t('enter_nif_cif_vat')}</li>
      <li><strong>{t('identity_document')}</strong>: {t('add_dni_nie_passport')}</li>
      <li><strong>{t('corporate_website')}</strong>: {t('add_company_website')}</li>
      <li><strong>{t('corporate_logo')}</strong>: {t('upload_logos_png_jpg_svg')}</li>
      <li><strong>{t('signature')}</strong>: {t('upload_signature_image')}</li>
    </ul>

    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>{t('keep_account_updated_benefits')}</p>
      </div>
    </div>
  </section>

  <section id="deviceAndSessionManagement">
    <h3>{t('device_session_management')}</h3>
    <p>{t('manage_active_sessions')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <p>{t('settings_devices')}</p>

    <ul>
      <li>{t('view_active_devices')}</li>
      <li>{t('close_single_session')}</li>
      <li>{t('close_all_sessions')}</li>
    </ul>

    <div className={styles.textGray}>{t('security_recommendations')}</div>
    <ul>
      <li>{t('always_logout_shared_computer')}</li>
      <li>
        {t('enable_2fa_for_security')}{' '}
        <a href="https://tudominio.com/ayuda/seguridad" target="_blank">
          {t('help_center')} &gt; {t('help_center_security')}
        </a>
      </li>
    </ul>
  </section>

  <section id="speechAndAccessibility">
    <h3>{t('speech_and_accessibility')}</h3>
    <p>{t('voice_input_output_functions')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <p>{t('settings_speech')}</p>

    <h4>{t('available_options')}</h4>
    <ul>
      <li><strong>{t('voice')}</strong>: {t('choose_female_or_male')}</li>
      <li><strong>{t('language')}</strong>: {t('select_manually_or_auto')}</li>
    </ul>

    <h4>{t('accessibility_features')}</h4>
    <ul>
      <li>{t('read_aloud_chat_responses')}</li>
      <li>{t('voice_commands_via_mic')}</li>
      <li>{t('read_selected_text')}</li>
    </ul>

    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>
          {t('learn_more_at')}{' '}
          <a href="https://tudominio.com/ayuda/agentes" target="_blank">
            {t('help_center')} &gt; {t('help_center_agents')}
          </a>
        </p>
      </div>
    </div>
  </section>

  <section id="workspaces">
    <h3>{t('workspaces')}</h3>
    <p>{t('workspace_description')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <p>{t('settings_workspaces')}</p>

    <p>{t('each_workspace_independent')}</p>

    <h4>{t('what_you_can_do_here')}</h4>
    <ul>
      <li>{t('view_your_workspaces')}</li>
      <li>{t('switch_active_workspace')}</li>
      <li>{t('accept_reject_invitations')}</li>
      <li>{t('edit_workspace_if_permitted')}</li>
      <li>{t('create_new_workspace')}</li>
    </ul>

    <h4>{t('switch_workspace')}</h4>
    <ul>
      <li>{t('click_avatar_choose_workspace')}</li>
      <li>{t('settings_workspaces_select')}</li>
    </ul>
    <p>{t('switch_is_immediate')}</p>

    <h4>{t('create_new_workspace_steps')}</h4>
    <ol className={styles.olstyle}>
      <li>
        <p>{t('access_settings_workspaces')}</p>
      </li>
      <li>
        <p>{t('complete_basic_info')}</p>
        <ul>
          <li>{t('workspace_name')}</li>
          <li>{t('upload_image_or_logo')}</li>
        </ul>
      </li>
      <li>
        <p>{t('define_visibility_roles')}</p>
        <ul>
          <li>{t('private_only_invited')}</li>
          <li>{t('public_visible_community')}</li>
          <li>{t('select_category')}</li>
          <li>{t('choose_pricing_mode')}</li>
          <li>{t('set_default_role')}</li>
        </ul>
      </li>
      <li>
        <p>{t('advanced_security')}</p>
        <ul>
          <li>{t('add_modification_password')}</li>
          <li>{t('restrict_external_agents')}</li>
        </ul>
      </li>
      <li>
        <p>{t('invite_members')}</p>
        <ul>
          <li>{t('add_emails_assign_roles')}</li>
        </ul>
      </li>
      <li>
        <p>{t('save_and_activate')}</p>
      </li>
    </ol>

    <h4>{t('owner_only_actions')}</h4>
    <ul>
      <li>{t('change_name_logo')}</li>
      <li>{t('configure_visibility')}</li>
      <li>{t('activate_deactivate_monetization')}</li>
      <li>{t('add_modification_password_owner')}</li>
      <li>{t('transfer_ownership')}</li>
    </ul>

    <h4>{t('delete_workspace')}</h4>
    <ol className={styles.olstyle}>
      <li>{t('go_to_settings_workspace')}</li>
      <li>{t('select_delete')}</li>
      <li>{t('confirm_with_password')}</li>
    </ol>
    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>{t('deletion_is_irreversible')}</p>
      </div>
    </div>
  </section>

  <section id="inviteTeamRolesAccess">
    <h3>{t('invite_team_roles_access')}</h3>
    <p>{t('manage_team_members')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <p>{t('settings_team')}</p>

    <h4>{t('invitations')}</h4>
    <p><strong>{t('who_can_invite')}</strong></p>
    <ul>
      <li>{t('owner_and_admin_can_invite')}</li>
      <li>{t('editor_can_invite_if_permitted')}</li>
    </ul>

    <p><strong>{t('requirements_before_invite')}</strong></p>
    <ul>
      <li>{t('name_email_required')}</li>
      <li>{t('assign_role_access')}</li>
      <li>{t('optional_digital_signature')}</li>
    </ul>

    <h4>{t('steps_to_invite')}</h4>
    <ol className={styles.olstyle}>
      <li>{t('go_to_settings_team')}</li>
      <li>{t('click_invite')}</li>
      <li>{t('enter_emails_comma_separated')}</li>
      <li>{t('select_role')}</li>
      <li>{t('add_message_optional')}</li>
      <li>{t('click_send')}</li>
    </ol>

    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>{t('assign_minimum_permissions')}</p>
      </div>
    </div>

    <h4>{t('team_management')}</h4>
    <ul>
      <li>{t('view_all_members')}</li>
      <li>{t('assign_modify_roles')}</li>
      <li>{t('edit_specific_permissions')}</li>
      <li>{t('control_folder_access')}</li>
    </ul>

    <h4>{t('access_levels')}</h4>
    <ul>
      <li><strong>{t('owner')}</strong>: {t('owner_description')}</li>
      <li><strong>{t('admin')}</strong>: {t('admin_description')}</li>
      <li><strong>{t('editor')}</strong>: {t('editor_description')}</li>
      <li><strong>{t('collaborator')}</strong>: {t('collaborator_description')}</li>
    </ul>

    <h4>{t('customizable_roles')}</h4>
    <p>{t('create_custom_roles')}</p>

    <h4>{t('permission_settings')}</h4>
    <p>{t('access_permissions_per_user')}</p>

    <h4>{t('best_practices')}</h4>
    <ul>
      <li>{t('assign_clear_roles')}</li>
      <li>{t('use_custom_roles_for_specific_cases')}</li>
      <li>{t('review_accesses_periodically')}</li>
      <li>{t('combine_roles_restrictions')}</li>
    </ul>
  </section>

  <section id="connectedAppsAndLLMs">
    <h3>{t('connected_apps_llms')}</h3>
    <p>{t('connect_manage_models_apps')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <p>{t('settings_connected_apps')}</p>

    <ul>
      <li>{t('connect_llms_via_api_key')}</li>
      <li>{t('view_connected_apps_status')}</li>
      <li>{t('each_workspace_has_own_connections')}</li>
      <li>{t('integrations_in_automations')}</li>
    </ul>

    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>
          {t('learn_more_at')}{' '}
          <a href="https://tudominio.com/ayuda/automatizaciones" target="_blank">
            {t('help_center')} &gt; {t('help_center_automations')}
          </a>
        </p>
      </div>
    </div>
  </section>

  <section id="llmTokens">
    <h3>{t('llm_tokens')}</h3>
    <p>{t('activate_valid_token')}</p>

    <h4>{t('what_is_a_token')}</h4>
    <p>{t('token_security_key')}</p>
    <p>{t('associated_external_account')}</p>
    <p>{t('check_token_costs')}</p>

    <h4>{t('invalid_token')}</h4>
    <ul>
      <li>{t('chat_alert')}</li>
      <li>{t('automations_paused')}</li>
      <li>{t('reasons_invalid_token')}</li>
    </ul>

    <h4>{t('multiple_tokens')}</h4>
    <p>{t('register_multiple_tokens')}</p>

    <h4>{t('no_token')}</h4>
    <p>{t('facturagpt_no_default_token')}</p>
    <p>{t('functions_requiring_token')}</p>

    <h4>{t('how_to_add_manage_tokens')}</h4>
    <ul>
      <li>
        <strong>{t('via_connected_apps')}</strong>: {t('go_to_settings_connected_apps')}
      </li>
      <li>
        <strong>{t('via_chat')}</strong>: {t('paste_token_in_chat')}
      </li>
    </ul>

    <h4>{t('where_get_token')}</h4>
    <ul>
      <li>
        <strong>OpenAI:</strong>
        <ul>
          <li>
            <a href="https://platform.openai.com/account/api-keys" target="_blank" rel="noopener">
              {t('openai_api_key_link')}
            </a>
          </li>
          <li>
            <a href="https://platform.openai.com/account/org-settings" target="_blank" rel="noopener">
              {t('openai_org_id_link')}
            </a>
          </li>
        </ul>
      </li>
      <li>
        <strong>Claude (Anthropic):</strong> {t('coming_soon_beta')}
      </li>
      <li>
        <strong>Gemini (Google):</strong> {t('private_testing_soon')}
      </li>
      <li>{t('other_models_coming')}</li>
    </ul>

    <h4>{t('revoke_token')}</h4>
    <ol className={styles.olstyle}>
      <li>{t('go_to_settings_connected_apps')}</li>
      <li>{t('find_app_model')}</li>
      <li>{t('click_disconnect')}</li>
    </ol>
    <p>{t('after_disconnect_functions_stop')}</p>

    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>{t('token_best_practices')}</p>
      </div>
    </div>
  </section>

  <section id="dataControl">
    <h3>{t('data_control')}</h3>
    <p>{t('centralized_data_management')}</p>

    <div className={styles.textGray}>{t('where_to_find_it')}</div>
    <p>{t('settings_data_control')}</p>

    <h4>{t('data_export')}</h4>
    <ul>
      <li>{t('export_personal_data')}</li>
      <li>{t('export_contacts')}</li>
      <li>{t('export_assets')}</li>
    </ul>

    <h4>{t('data_deletion')}</h4>
    <p><strong>{t('personal_actions')}</strong> ({t('affect_your_account')})</p>
    <ul>
      <li>{t('delete_all_notifications')}</li>
      <li>{t('delete_account_permanently')}</li>
    </ul>

    <p><strong>{t('global_actions')}</strong> ({t('affect_workspace_only_owners')})</p>
    <ul>
      <li>{t('delete_all_contacts')}</li>
      <li>{t('delete_all_assets')}</li>
      <li>{t('delete_all_workspace_data')}</li>
    </ul>

    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>{t('actions_cannot_be_undone')}</p>
      </div>
    </div>
  </section>
</div>
      </div>
  );
};

export default YourAccount;
