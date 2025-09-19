import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import styles from "../HelpCenter.module.css";
import { ReactComponent as AddNote } from "../../../assets/addNote.svg";
import { ReactComponent as AssetsGreenIcon } from "../../../assets/AssetsGreenIcon.svg";
import { ReactComponent as DraftIcon } from "../../../assets/draftIcon.svg";
import { ReactComponent as EmptyIcon } from "../../../assets/emptyIcon.svg";
import { ReactComponent as ErrorIcon } from "../../../assets/withErrorIcon.svg";
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";
import { ReactComponent as InProcess } from "../../../assets/inProcess.svg";
import { ReactComponent as InvalidIcon } from "../../../assets/invalidIcon.svg";
import { ReactComponent as PaidIcon } from "../../../assets/paidIcon.svg";
import { ReactComponent as RegisterIcon } from "../../../assets/registerIcon.svg";
import { ReactComponent as SendedIcon } from "../../../assets/sendedIcon.svg";
import RedirectionCategoryHelp from "../RedirectionCategoryHelp";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";

const AssetManagement = ({ 
  setSelectedCategory, 
  articles, 
  removeIds = false, 
  registerSectionRef 
}) => {
  const { t } = useTranslation("helpPage");

  const statusDocuments = [
    { key: t('invalid'), description: t('invalid_description'), icon: <InvalidIcon /> },
    { key: t('error'), description: t('error_description'), icon: <ErrorIcon /> },
    { key: t('empty'), description: t('empty_description'), icon: <EmptyIcon /> },
    { key: t('draft'), description: t('draft_description'), icon: <DraftIcon /> },
    { key: t('in_progress'), description: t('in_progress_description'), icon: <InProcess /> },
    { key: t('registered'), description: t('registered_description'), icon: <RegisterIcon /> },
    { key: t('sent'), description: t('sent_description'), icon: <SendedIcon /> },
    { key: t('paid'), description: t('paid_description'), icon: <PaidIcon /> },
    { key: t('approved'), description: t('approved_description') },
    { key: t('not_approved'), description: t('not_approved_description') },
  ];

  return (
    <div>
      <TemplateArticleHelp
        title={t('documents')}
        Icon={AssetsGreenIcon}
        setSelectedCategory={setSelectedCategory}
        validate={false}
      />

      <div className={styles.SteepCategory}>
        <section>
          <div
            {...(!removeIds && { id: "documents" })}
            ref={(el) => registerSectionRef && registerSectionRef("documents")(el)}
          >
            <h2>{t('documents')}</h2>
            <p>{t('documents_description')}</p>
            <p>{t('facturagpt_turns_files_into_knowledge')}</p>
          </div>

          <h3
            {...(!removeIds && { id: "what_is_documents_section" })}
            ref={(el) => registerSectionRef && registerSectionRef("what_is_documents_section")(el)}
          >
            {t('what_is_documents_section')}
          </h3>
          <p>{t('your_central_repository')}</p>
          <ul>
            <li>{t('save_files_different_formats')}</li>
            <li>{t('extract_key_info_automatically')}</li>
            <li>{t('relate_docs_to_tables_agents_automations')}</li>
            <li>{t('maintain_history_states_traceability')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('everything_you_upload_linked_to_workspace')}</p>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "ways_to_work_with_documents" })}
          ref={(el) => registerSectionRef && registerSectionRef("ways_to_work_with_documents")(el)}
        >
          <h3>{t('ways_to_work_with_documents')}</h3>
          <p>Puedes añadir documentos de varias maneras:</p>
          <ul>
            <li>{t('manual_upload_drag_drop_or_new')}</li>
            <li>{t('capture_with_camera')}</li>
            <li>{t('from_chat_write_upload')}</li>
            <li>{t('via_automation_collect_from_email_drive')}</li>
            <li>{t('generate_new_document_from_previous')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('for_advanced_cases_contact_sales')}{' '}
                <a href="mailto:sales@facturagpt.com">{t('contact_sales_team')}</a>
              </p>
            </div>
          </div>
          <h3 className={styles.textGray}>{t('processed_documents')}</h3>
          <ul className="actions-list">
            <li>{t('share_document_with_users_or_spaces')}</li>
            <li>{t('duplicate_document_to_reuse_content')}</li>
            <li>{t('send_via_email_through_different_methods')}</li>
            <li>{t('download_document_in_original_format')}</li>
            <li>{t('add_internal_notes_for_follow_up')}</li>
            <li>{t('move_document_to_another_folder_or_third_parties')}</li>
            <li>{t('print_without_downloading')}</li>
            <li>{t('find_automations_to_add_or_in_active_flow')}</li>
            <li>{t('chat_and_interact_from_main_chat_or_with_specific_agents')}</li>
            <li>{t('generate_and_modify_new_from_existing_base')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('auto_upload_from_email_or_drive_avoids_manual_upload')}
                {t('configure_your_flows_in')}{' '}
                <a href="#" target="_blank">
                  {t('help_center_automations')}
                </a>. {t('everything_will_be_linked_to_your_workspace')}
              </p>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "documentActions" })}
          ref={(el) => registerSectionRef && registerSectionRef("documentActions")(el)}
        >
          <h3 className={styles.textGray}>{t('document_actions')}</h3>
          <ul>
            <li>{t('share_document_with_users_workspaces')}</li>
            <li>{t('duplicate_document_to_reuse')}</li>
            <li>{t('send_email_via_different_methods')}</li>
            <li>{t('download_original_format')}</li>
            <li>{t('add_internal_notes_for_follow_up')}</li>
            <li>{t('move_to_another_folder_third_party')}</li>
            <li>{t('print_without_downloading')}</li>
            <li>{t('find_automations_to_add_or_active')}</li>
            <li>{t('interact_via_chat_or_with_agents')}</li>
            <li>{t('generate_modify_new_from_existing')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('auto_upload_from_email_or_drive_avoids_manual_upload')}
                {t('configure_your_flows_in')}{' '}
                <a href="#" target="_blank">
                  {t('help_center_automations')}
                </a>. {t('everything_will_be_linked_to_your_workspace')}
              </p>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "supported_file_types" })}
          ref={(el) => registerSectionRef && registerSectionRef("supported_file_types")(el)}
        >
          <h3>{t('supported_file_types')}</h3>
          <ul>
            <span>{t('facturagpt_supports')}</span>
            <li><strong>{t('documents')}</strong>: PDF, DOCX, ODT</li>
            <li><strong>{t('spreadsheets')}</strong>: XLSX, CSV</li>
            <li><strong>{t('images')}</strong>: JPG, PNG, TIFF, SVG</li>
            <li><strong>{t('compressed_files')}</strong>: ZIP (with automatic PDF extraction)</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('recommended_use_pdf_for_optimal_recognition')}</p>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "folder_structure_navigation" })}
          ref={(el) => registerSectionRef && registerSectionRef("folder_structure_navigation")(el)}
        >
          <h3>{t('folder_structure_navigation')}</h3>
          <ul>
            <li>{t('navigation_breadcrumbs')}</li>
            <li>{t('assign_colors_labels_for_quick_identification')}</li>
            <li>{t('combine_folders_with_filters')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('tip_use_clear_folder_structure')}</p>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "advanced_filters" })}
          ref={(el) => registerSectionRef && registerSectionRef("advanced_filters")(el)}
        >
          <h3>{t('advanced_filters')}</h3>
          <ul>
            <span>{t('you_can_filter_by')}</span>
            <li>{t('upload_or_issue_date')}</li>
            <li>{t('user_who_uploaded')}</li>
            <li>{t('document_type')}</li>
            <li>{t('document_status')}</li>
            <li>{t('extracted_variables')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "document_overview" })}
          ref={(el) => registerSectionRef && registerSectionRef("document_overview")(el)}
        >
          <h3>{t('document_overview')}</h3>
          <ul>
            <span>{t('each_document_has_enriched_preview')}</span>
            <li>{t('file_content')}</li>
            <li>{t('recognized_variables')}</li>
            <li>{t('action_history')}</li>
            <li>{t('relations_with_tables_automations')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "data_extraction" })}
          ref={(el) => registerSectionRef && registerSectionRef("data_extraction")(el)}
        >
          <h3>{t('data_extraction')}</h3>
          <p>{t('data_extraction_triggers')}</p>
          <ol>
            <li>
              <span className={styles.semibold}>{t('when_uploading_from_documents_section')}:</span> <p>{t('system_auto_recognizes_type_and_applies_model')}</p>
            </li>
            <li>
              <span className={styles.semibold}>{t('sending_file_from_chat_scraping')}:</span><p>{t('agent_processes_with_ia_and_extracts_values')}</p>
            </li>
            <li>
              <span className={styles.semibold}>{t('from_active_automation')}:</span> <p>{t('configure_flows_to_receive_and_extract_without_manual_input')}</p>
            </li>
          </ol>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <span>
                {t('see_article_in')}{' '}
                <a href="#" target="_blank">
                  {t('help_center_tables')}
                </a> {t('to_see_variable_types')}
              </span>
              <span>{t('custom_variables_configured_on_demand')}</span>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "document_states_and_approval" })}
          ref={(el) => registerSectionRef && registerSectionRef("document_states_and_approval")(el)}
        >
          <h3>{t('document_states_and_approval')}</h3>
          <p>{t("documents_in_some_status")}</p>
          <div className={styles.tableWrapper}>
            <table className={styles.customTable}>
              <colgroup>
                <col span="1" style={{ width: '120px' }} />
                <col span="1" style={{ width: 'auto' }} />
              </colgroup>
              <thead>
                <tr>
                  <th style={{ color: "#6E6E80" }}>{t('state')}</th>
                  <th nowrap style={{ color: "#6E6E80" }}>{t('description')}</th>
                </tr>
              </thead>
              <tbody>
                {statusDocuments.map((item, index) => (
                  <tr key={index}>
                    <td className={styles.InLine}>{item?.icon}{item.key}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "usageRecommendations" })}
          ref={(el) => registerSectionRef && registerSectionRef("usageRecommendations")(el)}
        >
          <h3 className={styles.textGray}>{t('usage_recommendations')}</h3>
          <ul>
            <li>{t('upload_legible_or_digitized_text')}</li>
            <li>{t('use_specific_categories')}</li>
            <li>{t('create_automations_for_repetitive_docs')}</li>
            <li>{t('leverage_extracted_variables')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('this_enables_internal_control_and_traceability')}</p>
            </div>
          </div>
        </section>

        <section
          {...(!removeIds && { id: "add_annotation" })}
          ref={(el) => registerSectionRef && registerSectionRef("add_annotation")(el)}
        >
          <h3>{t('add_annotation')}</h3>
          <ol className={styles.olstyle}>
            <li className={styles.inColumn}>
              <div className={styles.InLine}>
                <span className={styles.semibold}>{t('click_add_note')}</span>
                <AddNote />
              </div>
              <div className={styles.card}>
                <GreenExclamationIcon />
                <div className={styles.cardContent}>
                  <p>{t("note_avaible_tables_and_register")}</p>
                </div>
              </div>
            </li>
            <li>
              <ul>
                <span className={styles.semibold}>{t('write_note_text_and_customize')}</span>
                <li><span className={styles.semibold}>{t('color')}</span>: {t('choose_color_for_visual_diff')}</li>
                <li><span className={styles.semibold}>{t('format')}</span>: {t('apply_bold_italic_underline')}</li>
                <li><span className={styles.semibold}>{t('alignment')}</span>: {t('adjust_text_position')}</li>
                <li><span className={styles.semibold}>{t('links')}</span>: {t('add_visible_links')}</li>
              </ul>
            </li>
            <li className={styles.semibold}>{t('click_save_or_cancel')}</li>
          </ol>
        </section>

        <section
          {...(!removeIds && { id: "send_document_by_email" })}
          ref={(el) => registerSectionRef && registerSectionRef("send_document_by_email")(el)}
        >
          <h3>{t('send_document_by_email')}</h3>
          <ol className={styles.olstyle}>
            <li className={styles.inColumn}>
              <span className={styles.semibold}>{t('open_document_you_want')}</span>
              <div className={styles.card}>
                <GreenExclamationIcon />
                <div className={styles.cardContent}>
                  <p>{t('notes_available_in_tables_records')}</p>
                </div>
              </div>
            </li>
            <li className={styles.semibold}>{t('click_send_email_in_actions_tab')}</li>
            <li className={styles.semibold}>{t('select_change_email_connection')}</li>
            <li className={styles.semibold}>{t('fill_to_field')}</li>
            <li className={styles.semibold}>{t('add_subject')}</li>
            <li>
              <p className={styles.semibold}>{t('write_email_message')}</p>
              <ul>
                <li>{t('use_generate_with_ia')}</li>
                <li>{t('use_dynamic_tags_like_name')}</li>
                <li>{t('format_with_bold_lists_emojis_links')}</li>
              </ul>
            </li>
            <li>
              <p className={styles.semibold}>{t('save_message_as_template')}</p>
              <ul>
                <li>{t('click_save_response_to_store_in_saved_responses')}</li>
                <li>{t('note_to_save_successfully_subject_is_required_as_template_name')}</li>
                <li>{t('you_can_access_these_templates_in_saved_responses')}</li>
              </ul>
            </li>
            <li>
              <p className={styles.semibold}>{t('attach_more_files')}</p>
              <ul>
                <li>{t('if_accessed_from_action_in_document_it_will_be_attached_automatically')}</li>
              </ul>
            </li>
            <li className={styles.semibold}>{t('click_send_to_finish')}</li>
          </ol>
        </section>

        <section
          {...(!removeIds && { id: "create_billable_documents" })}
          ref={(el) => registerSectionRef && registerSectionRef("create_billable_documents")(el)}
        >
          <h3>{t('create_billable_documents')}</h3>
          <p>{t('facturagpt_allows_generate_invoices')}</p>

          <p className={styles.semibold}>{t('click_plus_sidebar')}</p>
          <ol className={styles.olstyle}>
            <li>
              <p className={styles.semibold}>{t('select_new_billable_or_from_agent')}</p>
              <ul>
                <li>{t('select_new_doc')}</li>
              </ul>
            </li>
            <li>
              <p className={styles.semibold}>{t('choose_document_type')}
                <ul>
                  <li>{t('invoice_quote_sales_order_purchase_order_delivery_note')}</li>
                </ul>
              </p>
            </li>
            <li>
              <p className={styles.semibold}>{t('fill_general_info')}</p>
              <ul>
                <li>{t('document_title')}</li>
                <li>{t('category_concept_for_classification')}</li>
                <li>{t('folder_location')}</li>
                <li>{t('issue_due_dates')}</li>
                <li>{t('invoice_number_auto_or_manual')}</li>
                <li>{t('customer_supplier_contact')}</li>
                <li>{t('add_logo_signature')}</li>
              </ul>
            </li>
            <li>
              <p className={styles.semibold}>{t('add_payment_conditions_methods')}</p>
              <ul>
                <li>{t('custom_payment_terms_footer')}</li>
                <li>{t('select_payment_methods')}</li>
              </ul>
            </li>
            <li>
              <p className={styles.semibold}>{t('add_concepts_lines')}</p>
              <ul>
                <li>{t('add_product_service_lines')}</li>
                <li>{t('quantities_unit_prices_taxes_discounts')}</li>
              </ul>
            </li>
            <li>
              <p className={styles.semibold}>{t('configure_advanced_options')}</p>
              <ul>
                <span>Para casos específicos, puedes añadir:</span>
                <li>{t('equivalence_surcharge')}</li>
                <li>{t('reimbursable_expenses')}</li>
                <li>{t('retentions_irpf')}</li>
                <li>{t('custom_fields_sector_specific')}</li>
              </ul>
              <p>{t('options_adapt_to_complex_operations')}</p>
            </li>
            <li>
              <p className={styles.semibold}>{t('review_document_summary')}</p>
              <ul>
                <span>Antes de guardar o enviar:</span>
                <li>{t('verify_calculations')}</li>
                <li>{t('check_dates')}</li>
                <li>{t('confirm_contact_payment_method')}</li>
                <li>{t('ensure_all_data_complete')}</li>
              </ul>
              <p>
                <ul><li>{t('this_step_reduces_issues_claims')}</li></ul>
              </p>
            </li>
            <li>
              <p className={styles.semibold}>{t('save_define_next_step')}</p>
              <ul>
                <li>{t('save_as_draft')}</li>
                <li>{t('preview_before_download')}</li>
                <li>{t('save_and_send')}</li>
              </ul>
            </li>
          </ol>
        </section>

        <section
          {...(!removeIds && { id: "document_security_traceability" })}
          ref={(el) => registerSectionRef && registerSectionRef("document_security_traceability")(el)}
        >
          <h3>{t('document_security_traceability')}</h3>
          <ul>
            <span>{t('you_can_locate_each_document_via')}</span>
            <li>{t('folder_logic_like_directory_tree')}</li>
            <li>{t('add_internal_notes_labels')}</li>
            <li>{t('access_logs_action_history')}</li>
            <li>{t('version_history')}</li>
            <li>{t('edit_lock_for_approved')}</li>
            <li>{t('encryption_digital_signature')}</li>
            <li>{t('download_audit_logs')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "activity" })}
          ref={(el) => registerSectionRef && registerSectionRef("activity")(el)}
        >
          <h3>{t('activity')}</h3>
          <ul>
            <span>{t('shows_complete_interaction_history')}</span>
            <li>{t('state_changes')}</li>
            <li>{t('edits_by_user_or_automations')}</li>
            <li>{t('automations_triggered')}</li>
            <li>{t('users_who_modified_approved')}</li>
            <li>{t('exact_times_dates')}</li>
          </ul>
        </section>

        <section
          {...(!removeIds && { id: "documentManagementOptions" })}
          ref={(el) => registerSectionRef && registerSectionRef("documentManagementOptions")(el)}
        >
          <h3 className={styles.textGray}>{t('document_management_options')}</h3>
          <ul>
            <span>{t('when_clicking_three_dots')}</span>
            <li><span className={styles.semibold}>{t('edit')}</span>: {t('modify_metadata_update_tags_states')}</li>
            <li><span className={styles.semibold}>{t('add_annotation')}</span>: {t('use_labels_internal_notes')}</li>
            <li><span className={styles.semibold}>{t('download')}</span>: {t('get_in_original_or_other_formats')}</li>
            <li><span className={styles.semibold}>{t('share')}</span>: {t('send_email_or_copy_secure_link')}</li>
            <li><span className={styles.semibold}>{t('delete')}</span>: {t('permanently_remove_from_workspace')}</li>
          </ul>
          <p>{t('these_actions_maintain_document_integrity')}</p>
        </section>

        <section
          {...(!removeIds && { id: "advancedSearch" })}
          ref={(el) => registerSectionRef && registerSectionRef("advancedSearch")(el)}
        >
          <h3>{t('advanced_search')}</h3>
          <p>{t('once_documents_uploaded_organized')}</p>
          <ol className={styles.olstyle}>
            <li>{t('click_funnel_icon_advanced_filters')}</li>
            <li>{t('adjust_criteria')}</li>
            <li>{t('click_search_to_show_results')}</li>
            <li>{t('click_cancel_to_clear_filters')}</li>
            <li>{t('pulse_embudo_icon_show_navbar')}</li>
            <li>{t('open_panel_where_could_custom_your_search')}</li>
          </ol>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('complies_with_audit_requirements')}</p>
            </div>
          </div>
        </section>
      </div>

      <div>
        <RedirectionCategoryHelp
          SelectedCategory={"docs"}
          articles={articles}
        />
      </div>
    </div>
  );
};

export default AssetManagement;