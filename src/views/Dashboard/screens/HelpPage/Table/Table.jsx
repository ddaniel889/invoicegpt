import React, { useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "../FirstSteeps/FirstSteeps.module.css";
import { ReactComponent as GreenDotsAppIcon } from "../../../assets/GreenDotsAppIcon.svg";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as BlackWarningIcon } from "../../../assets/BlackWarningIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as Gmail } from "../../../assets/gmailCircle.svg";
import { ReactComponent as OutlookCircle } from "../../../assets/outlookCircle.svg";
import { ReactComponent as DriveCircle } from "../../../assets/driveCircle.svg";
import { ReactComponent as SharePointCircle } from "../../../assets/sharePointCircle.svg";
import { ReactComponent as OneDriveCircle } from "../../../assets/oneDriveCircle.svg";
import { ReactComponent as Droopbox } from "../../../assets/droopbox.svg";
import { ReactComponent as GestionaEsPubliconNewLogoCircle } from "../../../assets/gestionaEsPubliconNewLogoCircle.svg";
import { ReactComponent as ExcelCircle } from "../../../assets/excelCircle.svg";
import { ReactComponent as AgenciaTributariaCircle } from "../../../assets/agenciaTributariaCircle.svg";
import { ReactComponent as PdfCircle } from "../../../assets/PdfCircle.svg";
import { ReactComponent as OdooCircleNew } from "../../../assets/OdooCircleNew.svg";
import { ReactComponent as A3Circle } from "../../../assets/a3Circle.svg";
import { ReactComponent as HubSportCircleWhite } from "../../../assets/HubSportCircleWhite.svg";
import { ReactComponent as Telematel } from "../../../assets/telematel.svg";
import { ReactComponent as WhatsappCircleWhite } from "../../../assets/WhatsappCircleWhite.svg";
import { ReactComponent as StripeCircleWhite } from "../../../assets/StripeCircleWhite.svg";
import { ReactComponent as HoldedCircleWhite } from "../../../assets/HoldedCircleWhite.svg";
import { ReactComponent as RocketIcon} from "../../../assets/rocketIcon.svg";
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";

import { useTranslation } from "react-i18next";
const Table = ({setSelectedCategory}) => {
  const { t } = useTranslation("helpPage");

 
  // const icons = [
  //   { id: 1, component: <Gmail /> },
  //   { id: 2, component: <OutlookCircle /> },
  //   { id: 3, component: <DriveCircle /> },
  //   { id: 4, component: <SharePointCircle /> },
  //   { id: 5, component: <OneDriveCircle /> },
  //   { id: 6, component: <Droopbox /> },
  //   { id: 7, component: <GestionaEsPubliconNewLogoCircle /> },
  //   { id: 8, component: <ExcelCircle /> },
  //   { id: 9, component: <AgenciaTributariaCircle /> },
  //   { id: 10, component: <PdfCircle /> },
  //   { id: 11, component: <OdooCircleNew /> },
  //   { id: 12, component: <A3Circle /> },
  //   { id: 13, component: <HubSportCircleWhite /> },
  //   { id: 14, component: <Telematel /> },
  //   { id: 15, component: <WhatsappCircleWhite /> },
  //   { id: 16, component: <StripeCircleWhite /> },
  //   { id: 17, component: <HoldedCircleWhite /> },
  // ];
  return (
    <div>
      <TemplateArticleHelp
        title={t("dynamic_tables")}
        Icon={GreenDotsAppIcon}
        setSelectedCategory={setSelectedCategory}
        validate={false}

      />
        <div className={styles.SteepCategory}>
  <section id="dynamicTables">
    <h2>{t('dynamic_tables')}</h2>
    
    <p>{t('dynamic_tables_description')}</p>

    <p>{t('tables_as_smart_repositories')}</p>

    <div className={styles.textGray}>{t('what_are_tables_for')}</div>
    <ul>
      <li>{t('structure_info_visually')}</li>
      <li>{t('save_data_from_sources')}</li>
      <li>{t('use_data_as_conditions')}</li>
      <li>{t('query_classify_edit')}</li>
      <li>{t('connect_elements_metrics')}</li>
    </ul>
    <p>{t('each_workspace_has_own_tables')}</p>
  </section>

  <section id="accessAndPermissions">
    <h3>{t('access_and_permissions')}</h3>
    <p>{t('you_can_access_tables_via')}</p>
    <ol className={styles.olstyle}>
      <li>{t('sidebar_tables')}</li>
      <li>
        {t('shortcut')}: <kbd>⌘+T</kbd> ({t('mac')}) {t('or')} <kbd>Shift+Ctrl+T</kbd> ({t('windows')})
      </li>
      <li>{t('from_chat_with_mentions')}</li>
    </ol>
    <p>{t('each_workspace_has_own_tables')}</p>

    <div className={styles.textGray}>{t('permissions_by_role')}</div>
    <ul>
      <li><strong>{t('collaborator')}</strong>: {t('collaborator_permissions')}</li>
      <li><strong>{t('editor_admin_owner')}</strong>: {t('editor_admin_owner_permissions')}</li>
    </ul>
  </section>

  <section id="planLimits">
    <h3>{t('limits_by_plan')}</h3>
    <p>{t('limits_depend_on_subscription')}</p>
    <ul>
      <li>{t('free_plan_limit')}</li>
      <li>{t('basic_plan_limit')}</li>
      <li>{t('autonomous_plan_limit')}</li>
      <li>{t('professional_plan_limit')}</li>
      <li>{t('business_plan_limit')}</li>
      <li>{t('enterprise_plan_limit')}</li>
      <li>{t('corporate_plan_limit')}</li>
    </ul>

    <p>{t('if_you_reach_limit')}</p>
    <ul>
      <li>{t('delete_old_tables')}</li>
      <li>{t('pay_for_extra_tables')}</li>
      <li>
        {t('upgrade_plan')}{' '}
        <a href="https://tudominio.com/ayuda/suscripcion" target="_blank">
          {t('help_center')} &gt; {t('help_center_subscription')}
        </a>
      </li>
    </ul>

    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>{t('performance_recommendation')}</p>
      </div>
    </div>
  </section>

  <section id="tableTypesAndUseCases">
    <h3>{t('table_types_and_use_cases')}</h3>
    <table className={styles.table}>
      <thead>
        <tr>
          <th>{t('table_type')}</th>
          <th>{t('main_use')}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{t('assets')}</td>
          <td>{t('inventory_tracking')}</td>
        </tr>
        <tr>
          <td>{t('contacts')}</td>
          <td>{t('manage_clients_suppliers')}</td>
        </tr>
        <tr>
          <td>{t('documents')}</td>
          <td>{t('structure_files_financial')}</td>
        </tr>
        <tr>
          <td>{t('custom_table')}</td>
          <td>{t('full_flexibility_fields')}</td>
        </tr>
      </tbody>
    </table>
  </section>

  <section id="defaultTables">
    <h3>{t('default_tables')}</h3>
    <p>{t('default_tables_on_workspace_creation')}</p>
    <ul>
      <li><strong>{t('contacts')}</strong>: {t('manage_key_entities')}</li>
      <li><strong>{t('assets')}</strong>: {t('control_inventory_products')}</li>
      <li><strong>{t('documents')}</strong>: {t('classify_and_structure_files')}</li>
    </ul>
    <p>{t('default_tables_essential_for')}</p>
    <p>{t('tables_update_automatically')}</p>
  </section>

  <section id="customTables">
    <h3>{t('custom_tables')}</h3>
    <p>{t('beyond_defaults_create_custom')}</p>
    <p>{t('structured_contacts_enhance_ia')}</p>

    <div className={styles.textGray}>{t('examples_of_use')}</div>
    <ul>
      <li>{t('architectural_plans')}</li>
      <li>{t('technical_sheets')}</li>
      <li>{t('contracts_clauses')}</li>
      <li>{t('payroll_employees')}</li>
    </ul>

    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>{t('tip_use_custom_tables_for_automations')}</p>
      </div>
    </div>
  </section>

  <section id="whatYouCanDoInTables">
    <h3>{t('what_you_can_do_in_tables')}</h3>
    <ul>
      <li>{t('edit_table_name_color_icon')}</li>
      <li>{t('delete_records_if_permitted')}</li>
      <li>{t('reorder_columns_manually')}</li>
      <li>{t('search_filter_by_status')}</li>
      <li>{t('query_from_chat_with_at')}</li>
      <li>{t('use_ia_for_reports')}</li>
    </ul>
  </section>

  <section id="tableOptionsMenu">
    <h3>{t('table_options_menu')}</h3>
    <p>{t('next_to_table_name_youll_find')}</p>
    <ul>
      <li><strong>{t('import')}</strong>: {t('upload_data_from_file')}</li>
      <li><strong>{t('export')}</strong>: {t('download_table_csv')}</li>
      <li><strong>{t('talk_to_table_ia')}</strong>: {t('start_conversational_analysis')}</li>
      <li><strong>{t('duplicate_table')}</strong>: {t('create_exact_copy')}</li>
      <li><strong>{t('add_record')}</strong>: {t('open_manual_form')}</li>
      <li><strong>{t('add_tag')}</strong>: {t('tag_for_search')}</li>
      <li><strong>{t('delete_table')}</strong>: {t('permanently_delete_table')}</li>
    </ul>
    <p>{t('tables_update_automatically')}</p>
  </section>

  <section id="createNewTableStepByStep">
    <h3>{t('create_new_table_step_by_step')}</h3>
    <ol className={styles.olstyle}>
      <li>
        <p>{t('click_new_table_sidebar')}</p>
      </li>
      <li>
        <p>{t('choose_table_type')}</p>
        <ul>
          <li>{t('assets_for_products')}</li>
          <li>{t('contacts_for_clients')}</li>
          <li>{t('documents_for_files')}</li>
          <li>{t('custom_table_for_any_data')}</li>
        </ul>
      </li>
      <li>
        <p>{t('configure_table_visibility')}</p>
        <ul>
          <li><strong>{t('public')}</strong>: {t('visible_to_all_workspace')}</li>
          <li><strong>{t('private')}</strong>: {t('visible_only_to_you')}</li>
        </ul>
        <p>{t('can_modify_later')}</p>
      </li>
      <li>
        <p>{t('assign_tags_optional')}</p>
      </li>
      <li>
        <p>{t('save_and_start_working')}</p>
      </li>
    </ol>
    <p>{t('only_owner_admin_editor_can_create_public_tables')}</p>
  </section>

  <section id="documentsTable">
    <h3>{t('documents_table')}</h3>
    <p>{t('documents_table_registers_all')}</p>
    <p>{t('every_time_you_upload')}</p>

    <div className={styles.textGray}>{t('what_you_can_do_with_documents_table')}</div>
    <ul>
      <li>{t('recognize_structured_data')}</li>
      <li>{t('share_collaboratively')}</li>
      <li>{t('visualize_search_filter')}</li>
      <li>{t('relate_documents_to_entities')}</li>
      <li>{t('export_migrate_via_flows')}</li>
      <li>{t('notify_create_alerts')}</li>
      <li>{t('interact_with_chat')}</li>
    </ul>
  </section>

  <section id="linkDocumentToDynamicTable">
    <h3>{t('link_new_document_to_table')}</h3>
    <ol className={styles.olstyle}>
      <li>
        <p>{t('ways_to_add_document')}</p>
        <ul>
          <li>{t('from_tables_section_upload')}</li>
          <li>{t('generate_document_via_ia')}</li>
          <li>
            {t('via_automation')}{' '}
            <a href="https://tudominio.com/ayuda/automatizaciones" target="_blank">
              {t('help_center')} &gt; {t('help_center_automations')}
            </a>
          </li>
        </ul>
      </li>
      <li>{t('select_destination_folder')}</li>
      <li>{t('edit_suggested_variables')}</li>
      <li>
        <p>{t('facturagpt_will_analyze')}</p>
        <p>{t('variables_extracted_updated')}</p>
      </li>
    </ol>
    <div className={styles.card}>
      <GreenExclamationIcon />
      <div className={styles.cardContent}>
        <p>
          {t('learn_more_about_upload')}{' '}
          <a href="https://tudominio.com/ayuda/documentos" target="_blank">
            {t('help_center')} &gt; {t('help_center_documents')}
          </a>
        </p>
      </div>
    </div>
  </section>

  <section id="contacts">
    <h3>{t('contacts')}</h3>
    <p>{t('contacts_table_centralizes_info')}</p>
    <p>{t('although_create_custom_tables')}</p>

    <div className={styles.textGray}>{t('what_are_contacts_for')}</div>
    <ul>
      <li>{t('segment_by_type')}</li>
      <li>{t('configure_payment_conditions')}</li>
      <li>{t('visualize_key_metrics')}</li>
      <li>{t('relate_to_documents_assets')}</li>
      <li>{t('automate_flows_based_on')}</li>
    </ul>
  </section>

  <section id="contactActions">
    <h3>{t('contact_actions')}</h3>
    <p>{t('from_contacts_table_or_individual')}</p>
    <ul>
      <li>{t('edit_delete_contacts')}</li>
      <li>{t('add_custom_variables')}</li>
      <li>{t('tag_categorize')}</li>
      <li>{t('view_related_documents')}</li>
      <li>{t('attach_files')}</li>
      <li>{t('use_chat_with_ia')}</li>
    </ul>
  </section>

  <section id="createNewContact">
    <h3>{t('how_to_create_new_contact')}</h3>
    <ol className={styles.olstyle}>
      <li>
        <h4>{t('manual_upload')}</h4>
        <ol className={styles.olstyle}>
          <li>{t('go_to_tables_contacts_add')}</li>
          <li>{t('click_new_contact')}</li>
          <li>{t('fill_main_fields')}</li>
          <li>{t('add_tags_categories')}</li>
          <li>{t('add_additional_variables')}</li>
          <li>{t('save_contact')}</li>
        </ol>
      </li>
      <li>
        <h4>{t('auto_scan_from_documents')}</h4>
        <p>{t('facturagpt_detects_contact_data')}</p>
        <p>
          <a href="https://tudominio.com/ayuda/documentos" target="_blank">
            {t('help_center')} &gt; {t('help_center_documents')}
          </a>
        </p>
      </li>
      <li>
        <h4>{t('automated_flows_for_contacts')}</h4>
        <p>{t('automate_contact_creation')}</p>
        <p>
          <a href="https://tudominio.com/ayuda/automatizaciones" target="_blank">
            {t('help_center')} &gt; {t('help_center_automations')}
          </a>
        </p>
      </li>
      <li>
        <h4>{t('import_contacts_from_file')}</h4>
        <ol className={styles.olstyle}>
          <li>{t('click_three_dots_contacts')}</li>
          <li>{t('select_import')}</li>
          <li>{t('upload_csv_xls')}</li>
          <li>{t('check_template_optional')}</li>
          <li>{t('contacts_created_automatically')}</li>
        </ol>
      </li>
    </ol>
  </section>

  <section id="assets">
    <h3>{t('assets')}</h3>
    <p>{t('assets_table_manage_inventory')}</p>
    <p>{t('each_asset_impacts_directly')}</p>

    <div className={styles.textGray}>{t('what_are_assets_for')}</div>
    <ul>
      <li>{t('register_products_services')}</li>
      <li>{t('control_inventory_locations')}</li>
      <li>{t('analyze_asset_evolution')}</li>
      <li>{t('associate_invoices_contracts')}</li>
      <li>{t('automate_management_processes')}</li>
    </ul>
  </section>

  <section id="assetActions">
    <h3>{t('asset_actions')}</h3>
    <ul>
      <li>{t('edit_delete_assets')}</li>
      <li>{t('add_tags_categories')}</li>
      <li>{t('view_key_metrics')}</li>
      <li>{t('view_usage_patterns')}</li>
      <li>{t('assign_relations')}</li>
      <li>{t('attach_tech_docs')}</li>
      <li>{t('detect_duplicates')}</li>
      <li>{t('manage_locations')}</li>
      <li>{t('use_automations')}</li>
      <li>{t('query_update_via_chat')}</li>
    </ul>
  </section>

  <section id="createNewAsset">
    <h3>{t('how_to_create_new_asset')}</h3>
    <ol className={styles.olstyle}>
      <li>
        <h4>{t('manual_upload')}</h4>
        <ol className={styles.olstyle}>
          <li>{t('go_to_tables_assets_add')}</li>
          <li>{t('click_new_asset')}</li>
          <li>{t('enter_fields_name_type')}</li>
          <li>{t('add_tags_variables')}</li>
          <li>{t('save_asset')}</li>
        </ol>
      </li>
      <li>
        <h4>{t('scan_from_documents')}</h4>
        <p>
          <a href="https://tudominio.com/ayuda/documentos" target="_blank">
            {t('help_center')} &gt; {t('help_center_documents')}
          </a>
        </p>
      </li>
      <li>
        <h4>{t('automated_flows')}</h4>
        <p>
          <a href="https://tudominio.com/ayuda/automatizaciones" target="_blank">
            {t('help_center')} &gt; {t('help_center_automations')}
          </a>
        </p>
      </li>
      <li>
        <h4>{t('import_assets_from_file')}</h4>
        <ol className={styles.olstyle}>
          <li>{t('click_three_dots_assets')}</li>
          <li>{t('select_import')}</li>
          <li>{t('upload_csv_xls')}</li>
          <li>{t('check_template_optional')}</li>
          <li>{t('assets_created_automatically')}</li>
        </ol>
      </li>
    </ol>
  </section>

  <section id="tableVisibility">
    <h3>{t('table_visibility')}</h3>
    <ul>
      <li><strong>{t('public')}</strong>: {t('visible_to_all_members')}</li>
      <li><strong>{t('private')}</strong>: {t('visible_only_to_you_or_invited')}</li>
    </ul>
    <p>{t('if_workspace_published_community')}</p>
  </section>

  <section id="importExportData">
    <h3>{t('import_export_data')}</h3>
    <ul>
      <li><strong>{t('import')}</strong>: {t('from_csv_excel_google_sheets_api')}</li>
      <li><strong>{t('export')}</strong>: {t('download_csv_excel')}</li>
      <li><strong>{t('automation')}</strong>: {t('keep_tables_synced_with_crms')}</li>
    </ul>
    <p>{t('remember_connect_table_with_automations')}</p>
  </section>

  <section id="variablesTypesAndBestPractices">
    <h3>{t('variables_types_and_best_practices')}</h3>
    <p>{t('variables_are_the_base')}</p>

    <div className={styles.textGray}>{t('what_are_variables_for')}</div>
    <ul>
      <li>{t('customize_visible_fields')}</li>
      <li>{t('automate_flows_conditions')}</li>
      <li>{t('filter_group_classify')}</li>
      <li>{t('make_intelligent_queries')}</li>
      <li>{t('feed_chat_responses_with_at')}</li>
    </ul>

    <h4>{t('types_of_variables')}</h4>
    <ul>
      <li>
        <strong>{t('global_variables')}</strong>: {t('columns_added_to_table')}
        <ul>
          <li>{t('example_add_proveedor_column')}</li>
          <li>{t('managed_from_table_config')}</li>
          <li>{t('used_for_filters_conditions')}</li>
        </ul>
      </li>
      <li>
        <strong>{t('per_record_variables')}</strong>: {t('values_entered_per_row')}
      </li>
    </ul>

    <div className={styles.textGray}>{t('where_are_variables_used')}</div>
    <ul>
      <li><strong>{t('contacts')}</strong>: {t('variables_contacts_examples')}</li>
      <li><strong>{t('assets')}</strong>: {t('variables_assets_examples')}</li>
      <li><strong>{t('documents')}</strong>: {t('variables_documents_examples')}</li>
      <li><strong>{t('custom_tables')}</strong>: {t('variables_custom_tables_examples')}</li>
    </ul>
  </section>

  <section id="availableVariableTypes">
    <h3>{t('available_variable_types')}</h3>
    <div className={styles.variableTypesGrid}>
      <div>{t('text')}</div>
      <div>{t('number')}</div>
      <div>{t('amount')}</div>
      <div>{t('unit_of_measure')}</div>
      <div>{t('percentages')}</div>
      <div>{t('emails')}</div>
      <div>{t('urls')}</div>
      <div>{t('phones')}</div>
      <div>{t('date')}</div>
      <div>{t('time')}</div>
      <div>{t('datetime')}</div>
      <div>{t('duration')}</div>
      <div>{t('rich_text')}</div>
      <div>{t('html')}</div>
      <div>{t('tags')}</div>
      <div>{t('array')}</div>
      <div>{t('object')}</div>
      <div>{t('expression')}</div>
      <div>{t('multiple_files')}</div>
      <div>{t('voice_recorder')}</div>
      <div>{t('checklist')}</div>
      <div>{t('json')}</div>
      <div>{t('xml')}</div>
      <div>{t('currency')}</div>
      <div>{t('uuid')}</div>
      <div>{t('qr')}</div>
      <div>{t('barcode')}</div>
      <div>{t('digital_signature')}</div>
      <div>{t('coordinates')}</div>
      <div>{t('map')}</div>
      <div>{t('status')}</div>
      <div>{t('contact_selector')}</div>
      <div>{t('asset_selector')}</div>
      <div>{t('language')}</div>
      <div>{t('location')}</div>
      <div>{t('dimensions')}</div>
      <div>{t('dataset')}</div>
      <div>{t('image')}</div>
      <div>{t('video')}</div>
      <div>{t('audio')}</div>
      <div>{t('color')}</div>
      <div>{t('password')}</div>
      <div>{t('rating')}</div>
    </div>
  </section>

  <section id="howToAddVariables">
    <h3>{t('how_to_add_variables')}</h3>
    <ol className={styles.olstyle}>
      <li>
        <h4>{t('from_record_view')}</h4>
        <ol className={styles.olstyle}>
          <li>{t('open_record_in_table')}</li>
          <li>{t('click_new_variable')}</li>
          <li>{t('select_type')}</li>
          <li>{t('enter_name_values')}</li>
          <li>{t('save_immediately')}</li>
        </ol>
        <p>{t('enable_create_another')}</p>
      </li>
      <li>
        <h4>{t('from_chat')}</h4>
        <ol className={styles.olstyle}>
          <li>{t('mention_record_at')}</li>
          <li>{t('use_commands_add_variable')}</li>
          <li>{t('ia_suggests_variables')}</li>
          <li>{t('confirm_save_interactive')}</li>
        </ol>
        <p>{t('applied_automatically')}</p>
      </li>
      <li>
        <h4>{t('via_automated_flows')}</h4>
        <p>{t('automate_creation_update')}</p>
        <p>
          <a href="https://tudominio.com/ayuda/automatizaciones" target="_blank">
            {t('help_center')} &gt; {t('help_center_automations')}
          </a>
        </p>
        <p>{t('contact_sales_for_advanced')}</p>
      </li>
      <li>
        <h4>{t('from_table_settings_global_variable')}</h4>
        <ol className={styles.olstyle}>
          <li>{t('go_to_table')}</li>
          <li>{t('click_three_dots_edit_columns')}</li>
          <li>{t('add_new_global_variable')}</li>
          <li>{t('save_as_column')}</li>
        </ol>
      </li>
    </ol>
  </section>

  <section id="dataTableRelationships">
    <h3>{t('data_table_relationships')}</h3>
    <p>{t('relationships_allow_connect')}</p>

    <h4>{t('types_of_relationships')}</h4>
    <ul>
      <li><strong>1:1</strong>: {t('one_to_one_description')}</li>
      <li><strong>1:N</strong>: {t('one_to_many_description')}</li>
      <li><strong>N:N</strong>: {t('many_to_many_description')}</li>
    </ul>
    <p>{t('example_one_to_many')}</p>

    <h4>{t('relationships_between_global_variables')}</h4>
    <p>{t('link_columns_between_tables')}</p>
    <ul>
      <li><strong>{t('example1')}</strong>: {t('example1_description')}</li>
      <li><strong>{t('example2')}</strong>: {t('example2_description')}</li>
    </ul>
  </section>

  <section id="createRelationshipFromChat">
    <h3>{t('create_relationship_from_chat')}</h3>
    <p>{t('use_mentions_with_at')}</p>
    <pre>@{t('invoices')}.Email = @{t('contacts')}.Email</pre>
    <pre>@{t('maintenance')}.ActivoID = @{t('inventory')}.ActivoID</pre>
  </section>

  <section id="createRelationshipFromTables">
    <h3>{t('create_relationship_from_tables')}</h3>
    <ol className={styles.olstyle}>
      <li>{t('go_to_tables_select_table_add_relation')}</li>
      <li>{t('define_relation_type')}</li>
      <li>{t('select_other_table_variable')}</li>
      <li>{t('save_relation_appears')}</li>
    </ol>
  </section>

  <section id="advancedFunctionsWithIA">
    <h3>{t('advanced_functions_with_ia')}</h3>
    <ul>
      <li>{t('table_ia_query_natural_language')}</li>
      <li>{t('auto_generation_from_documents')}</li>
      <li>{t('smart_summaries_ask_ia')}</li>
      <li>{t('queries_with_at_calls')}</li>
    </ul>
  </section>

  <section id="bestPracticesAndUsageTips">
    <h3>{t('best_practices_and_usage_tips')}</h3>
    <div className={styles.textGray}>{t('table_structure_and_setup')}</div>
    <ul>
      <li>{t('define_structure_with_globals')}</li>
      <li>{t('use_clear_names_no_spaces')}</li>
      <li>{t('use_dropdowns_tags_colors')}</li>
      <li>{t('use_booleans_for_conditions')}</li>
      <li>{t('use_date_variables_for_tracking')}</li>
    </ul>

    <div className={styles.textGray}>{t('automation_operational_intelligence')}</div>
    <ul>
      <li>{t('use_variables_as_conditions')}</li>
      <li>{t('relate_variables_between_tables')}</li>
      <li>{t('activate_classification_automations')}</li>
      <li>{t('leverage_chat_with_ia')}</li>
    </ul>

    <div className={styles.textGray}>{t('document_management_analysis')}</div>
    <ul>
      <li>{t('attach_relevant_files')}</li>
      <li>{t('query_key_metrics')}</li>
      <li>{t('visualize_patterns_history')}</li>
    </ul>

    <div className={styles.textGray}>{t('data_maintenance_consistency')}</div>
    <ul>
      <li>{t('periodic_import_export')}</li>
      <li>{t('connect_to_external_sources')}</li>
      <li>{t('review_duplicates_standardize')}</li>
    </ul>

    <div className={styles.textGray}>{t('access_visibility')}</div>
    <ul>
      <li>{t('configure_visibility_sensitive')}</li>
    </ul>

    <div className={styles.textGray}>{t('advanced_customization')}</div>
    <ul>
      <li>{t('create_custom_tables_fields')}</li>
      <li>{t('add_any_variable_type')}</li>
      <li>{t('create_dynamic_filters')}</li>
      <li>{t('reuse_variables_between_tables')}</li>
    </ul>
  </section>
</div>
    </div>
  );
};

export default Table;
