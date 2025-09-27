import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import styles from "../HelpCenter.module.css";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as ContactsGreenIcon } from "../../../assets/ContactsGreenIcon.svg";
import { ReactComponent as DownloadButtonIcon } from "../../../assets/DownloadButtonIcon.svg";
import { ReactComponent as FilterIconBars } from "../../../assets/S3/filterIconBars.svg";
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";
import { ReactComponent as Micro } from "../../../assets/icon-micro.svg";
import { ReactComponent as NewChat } from "../../../assets/NewChatHelpCenterIcon.svg";
import { ReactComponent as OndaIcon } from "../../../assets/ondaIcon.svg";
import { ReactComponent as UpAndDowmVolume } from "../../../assets/UpAndDowmVolume.svg";
import RedirectionCategoryHelp from "../RedirectionCategoryHelp";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";

const ContactManagement = ({ 
  setSelectedCategory, 
  articles, 
  removeIds = false, 
  registerSectionRef 
}) => {
  const { t } = useTranslation("helpPage");

  return (
    <div>
      <TemplateArticleHelp
        title={t('agents')}
        Icon={ContactsGreenIcon}
        setSelectedCategory={setSelectedCategory}
        validate={false}
      />

      <div className={styles.SteepCategory}>
        <section {...(!removeIds && { id: "agents" })} ref={(el) => registerSectionRef && registerSectionRef("agents")(el)}>
          <h2>{t('agents')}</h2>
          <p>{t('agents_description')}</p>
          <p>{t('agents_more_chat')}</p>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('agents_require_token')}{' '}
                <a href="#" target="_blank">
                    {t('your_account')}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "what_are_agents" })} ref={(el) => registerSectionRef && registerSectionRef("what_are_agents")(el)}>
          <h3>{t('what_are_agents')}</h3>
          <ul>
            <span>{t('agent_is_ia_system')}</span>
            <li>{t('answer_questions_on_data')}</li>
            <li>{t('execute_automations')}</li>
            <li>{t('access_docs_tables')}</li>
            <li>{t('connect_external_apps')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('think_of_them_as_mini_apps')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "whereToFindAgents" })} ref={(el) => registerSectionRef && registerSectionRef("whereToFindAgents")(el)}>
          <h3 className={styles.textGray}>{t('where_to_find_agents')}</h3>
          <ol className={styles.olstyle}>
            <li>
              <span className={styles.semibold}>{t('go_to_conversations_section')}</span>
              <p>{t('access_to_sideBar_agents')}</p>
            </li>
            <li>
              <span className={styles.semibold}>{t('opens_last_active_conversation')}</span>
              <p>{t('select_agents_last_open_chat')}</p>
            </li>
            <li>
              <span className={styles.semibold}>{t('click_new_chat')}</span>
              <div className={styles.inColumn}>
                <span>{t('you_will_find_side_bar_buttom_explorer')}</span>
                <span className={styles.InLine}><NewChat />  Nuevo Chat</span>
              </div>
            </li>
            <li>
              <span className={styles.semibold}>{t('new_thread_with_agent')}</span>
              <p>{t('could_start_from_zero_without_delete')}</p>
            </li>
          </ol>
          <p><span className={styles.semibold}>{t('general_chat_title')}</span>{t('general_chat_description')}</p>
        </section>

        <section {...(!removeIds && { id: "available_capabilities" })} ref={(el) => registerSectionRef && registerSectionRef("available_capabilities")(el)}>
          <h3>{t('available_capabilities')}</h3>
          <p>{t('each_agent_can_have_capabilities')}</p>
          <ul>
            <li>{t('natural_language_conversation')}</li>
            <li>{t('access_documents')}</li>
            <li>{t('access_tables')}</li>
            <li>{t('execute_automations')}</li>
            <li>{t('web_scraping')}</li>
            <li>{t('code_generation')}</li>
            <li>{t('process_images_attachments')}</li>
            <li>{t('multimodal_support')}</li>
          </ul>

          <h4>{t('extra_capabilities')}</h4>
          <ul>
            <li>{t('web_search')}</li>
            <li>{t('image_generation')}</li>
            <li>{t('code_interpreter_data_analysis')}</li>
            <li>{t('workspace_access')}</li>
            <li>{t('tables_permissions')}</li>
            <li>{t('automations_permissions')}</li>
          </ul>

          <h4>{t('coming_soon')}</h4>
          <ul>
            <li>{t('app_code_editor')}</li>
            <li>{t('document_editor')}</li>
            <li>{t('bluetooth_connection')}</li>
            <span>{t('tip_activate_only_needed_capabilities')}</span>
          </ul>

          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('note_some_capabilities_require_tokens')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "agent_general_vs_custom" })} ref={(el) => registerSectionRef && registerSectionRef("agent_general_vs_custom")(el)}>
          <h3>{t('agent_general_vs_custom')}</h3>
          <ul>
            <li className={styles.inColumn}>
              <span className={styles.semibold}>{t('general_agent')}→</span>
              <span>{t('general_agent_all_functions')}</span>
              <span>{t('team_can_query_freely')}</span>
              <span>{t('anyone_can_start_conversation')}</span>
              <span>{t('automate_across_docs_third_party')}</span>
              <span>{t('can_be_public_or_private')}</span>
            </li>
          </ul>

          <ul>
            <li className={styles.inColumn}>
              <span className={styles.semibold}>{t('custom_agents')}→</span>
              <span>{t('custom_agents_specific_roles')}</span>
              <span>{t('only_owner_admin_can_create')}</span>
              <span>{t('only_invited_team_can_converse')}</span>
              <span>{t('automate_across_docs_third_party')}</span>
              <span>{t('can_be_public_or_private')}</span>
            </li>
          </ul>

          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('tip_use_custom_for_repetitive_tasks')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "voice_and_accessibility" })} ref={(el) => registerSectionRef && registerSectionRef("voice_and_accessibility")(el)}>
          <h3>{t('voice_and_accessibility')}</h3>
          <ul>
            <span>{t('agents_can_be_used_with')}</span>
            <li>{t('voice_input')}</li>
            <li>{t('spoken_responses')}</li>
          </ul>
          <h3 {...(!removeIds && { id: "send_read_voice_messages" })} className={styles.textGray} ref={(el) => registerSectionRef && registerSectionRef("send_read_voice_messages")(el)}>
            {t('send_read_voice_messages')}
          </h3>
          <p>{t('voice_functions_improve_accessibility')}</p>

          <h4>{t('wave_icon_direct_recording')}</h4>
          <ul>
            <li>{t('location')} {t('top_right_navigation_bar')}</li>
            <li>{t('function')} {t('records_voice_sends_to_general_chat')}</li>
            <li>{t('fastest_way_to_interact')}</li>
            <p><OndaIcon /></p>
          </ul>

          <h4>{t('speaker_icon_message_reader')}</h4>
          <ul>
            <li>{t('location')} {t('bottom_of_each_conversation')}</li>
            <li>{t('function')} {t('reads_last_message_aloud')}</li>
            <li>{t('auto_read_if_enabled')}</li>
            <li>{t('click_any_message_to_read')}</li>
            <span>{t('improves_accessibility')}</span>
            <p><UpAndDowmVolume /></p>
          </ul>

          <h4>{t('microphone_icon_voice_recorder')}</h4>
          <ul>
            <li>{t('location')} {t('next_to_text_field_in_chats')}</li>
            <li>{t('function')} {t('records_voice_to_text')}</li>
            <li>{t('transcription_editable')}</li>
          </ul>
          <ul>
            <span>{t('common_uses')}:</span>
            <li>{t('dictate_questions_commands')}</li>
            <li>{t('perform_queries_while_multitasking')}</li>
            <li>{t('facilitate_input_for_users_with_difficulties')}</li>
            <p><Micro /></p>
          </ul>

          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <ul>
                <span>{t('advices_specific_to_instruction')}</span>
                <li>{t('nice_advices')}</li>
                <li>{t('bad_advices')}</li>
              </ul>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "share_and_monetize_agents" })} ref={(el) => registerSectionRef && registerSectionRef("share_and_monetize_agents")(el)}>
          <h3>{t('share_and_monetize_agents')}</h3>
          <p>{t('from_agent_info_section_you_can')}</p>
          <ul>
            <li>{t('publish_agent_for_others')}</li>
            <li>{t('set_free_or_paid')}</li>
            <li>{t('monetize_with_licenses_subscriptions')}</li>
          </ul>
          <p>
            {t('public_agents_receive_ratings')}{' '}
            <a style={{ color: "#10A37F" }} href="#" target="_blank">
              {t('help_center_community')}
            </a>
          </p>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('important_public_agent_never_shares_private_data')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "create_and_configure_agent" })} ref={(el) => registerSectionRef && registerSectionRef("create_and_configure_agent")(el)}>
          <h3>{t('create_and_configure_agent')}</h3>
          <ol className={styles.olstyle}>
            <li>{t('go_to_agents_new_agent')}</li>
            <li>{t('set_name_description')}</li>
            <li>
              <span>{t('configure_visibility')}</span>
              <ul>
                <li>{t('private_or_your_workspace')}</li>
                <li>{t('public_from_comunity')}</li>
              </ul>
            </li>
            <li>{t('define_tone')}</li>
            <li>{t('adjust_ia_temperature')} <span style={{ fontSize: "10px" }}>{t('more_low_more_high')}</span></li>
            <li>{t('select_capabilities')}</li>
            <li>{t('save_and_activate')}</li>
          </ol>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('learn_more_at')}{' '}
                <a href="#" target="_blank">
                  {t('help_center_automations')}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "temperature_and_tone_settings" })} ref={(el) => registerSectionRef && registerSectionRef("temperature_and_tone_settings")(el)}>
          <h3>{t('temperature_and_tone_settings')}</h3>
          <p>{t('this_section_defines_style')}</p>
          <p className={styles.textGray}>{t('default_weather')}</p>
          <p>{t('to_create_new_agent_get_10_temperature')}</p>
          <div className={styles.tableWrapper}>
            <table className={styles.customTable}>
              <colgroup>
                <col span="1" style={{ width: '150px' }} />
                <col span="1" style={{ width: 'auto' }} />
              </colgroup>
              <thead>
                <tr>
                  <th style={{ color: "#6E6E80" }}>{t('model')}</th>
                  <th style={{ color: "#6E6E80" }}>{t('description')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t('tone')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('style_language')}</td>
                </tr>
                <tr>
                  <td>{t('detail_level')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('amount_depth_info')}</td>
                </tr>
                <tr>
                  <td>{t('age_experience')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('technical_vocabulary')}</td>
                </tr>
                <tr>
                  <td>{t('availability')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('proactivity_in_responses')}</td>
                </tr>
                <tr>
                  <td>{t('use_of_emojis')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('visual_expressiveness')}</td>
                </tr>
                <tr>
                  <td>{t('inclusive_language')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('attention_to_neutrality')}</td>
                </tr>
                <tr>
                  <td>{t('formality')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('style_of_address')}</td>
                </tr>
                <tr>
                  <td>{t('precision')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('level_of_rigor')}</td>
                </tr>
                <tr>
                  <td>{t('coherence')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('logic_between_responses')}</td>
                </tr>
                <tr>
                  <td>{t('emotional_language')}</td>
                  <td style={{ color: "#6E6E80" }}>{t('emotional_charge')}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('you_can_edit_delete_temperatures')}</p>
            </div>
            <div className={styles.buttomBackground}>
              <span>{t('add_temperature')}</span>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "howToAddNewTemperature" })} ref={(el) => registerSectionRef && registerSectionRef("howToAddNewTemperature")(el)}>
          <h3 className={styles.textGray}>{t('how_to_add_new_temperature')}</h3>
          <ol className={styles.olstyle}>
            <li className={styles.semibold}>{t('click_add_temperature')}</li>
            <li><span className={styles.semibold}>{t('assign_descriptive_name')}</span> {t("assign_descriptive_example")}</li>
            <li className={styles.semibold}>{t('adjust_10_values_slider')}</li>
            <li className={styles.semibold}>{t('write_short_description')}</li>
            <li className={styles.semibold}>{t('use_test_button')}</li>
            <li className={styles.semibold}>{t('save_changes')}</li>
          </ol>
          <p>{t('you_can_have_as_many_temperatures_as_needed')}</p>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('tip_think_of_temperature_as_emotional_functional_profile')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "programmed_responses" })} ref={(el) => registerSectionRef && registerSectionRef("programmed_responses")(el)}>
          <h3>{t('programmed_responses')}</h3>
          <p>{t('facturagpt_agents_allow_configured_responses')}</p>
          <div className={styles.textGray}>{t('how_to_create_new_temperature')}</div>
          <p>{t('simple_rules_for_automatic_replies')}</p>

          <ul>
            <div className={styles.semibold}>{t('useful_for')}</div>
            <li>{t('welcome_messages')}</li>
            <li>{t('frequent_clarifications')}</li>
            <li>{t('quick_instructions')}</li>
            <li>{t('custom_error_messages')}</li>
          </ul>

          <span className={styles.textGray}>{t('how_to_configure')}</span>
          <ol className={styles.olstyle}>
            <li>{t('access_agent_settings')}</li>
            <li>{t('go_to_behavior_tab')}</li>
            <li>{t('click_new_programmed_response')}</li>
            <li className={styles.inColumn}>
              <span>{t('set_up_the_fields')}</span>
              <span>{t('when_user_asks_about')} {t('add_keywords_phrases')}</span>
              <span>{t('agent_should_respond')} {t('define_message')}</span>
              <div>
                <ul>
                  <span><strong>{t('activation_frequency')}:</strong> {t('set_days_hours')}</span>
                  <li>{t('set_days_hours_options_days')}</li>
                  <li>{t('set_days_hours_options_horarios')}</li>
                </ul>
                <span>{t('set_days_hours_options_comment')}</span>
              </div>
            </li>
            <li className={styles.semibold}>{t('add_multiple_triggers_responses')}</li>
          </ol>

          <ul>
            <span className={styles.textGray}>{t('usage_recommendations')}</span>
            <li>{t('use_key_words')}</li>
            <li>{t('configure_answer_utils_and_easy_understand')}</li>
            <li>{t('add_links_reference_if_neccessary')}</li>
            <li>{t('can_combine_answer_preprogrammed')}</li>
          </ul>
        </section>

        <section {...(!removeIds && { id: "upload_and_scraping" })} ref={(el) => registerSectionRef && registerSectionRef("upload_and_scraping")(el)}>
          <h3 className={styles.semibold}>{t('upload_and_scraping')}</h3>
          <ol>
            <li>{t('upload_documents_to_agent_chat')}</li>
            <li>{t('web_scraping_give_url')}</li>
          </ol>

          <p className={styles.semibold}>{t('agent_processes_and_can')}</p>
          <ul>
            <li>{t('extract_key_variables')}</li>
            <li>{t('classify_in_tables')}</li>
            <li>{t('generate_summaries_reports')}</li>
          </ul>
        </section>

        <section {...(!removeIds && { id: "visibility_share_publish" })} ref={(el) => registerSectionRef && registerSectionRef("visibility_share_publish")(el)}>
          <h3>{t('visibility_share_publish')}</h3>
          <p>{t('in_facturagpt_you_can_decide_who_has_access')}</p>
          <ol>
            <li>
              <span className={styles.semibold}>{t('private_default')}</span>
              <ul>
                <li>{t('only_you_can_see_use')}</li>
                <li>{t('ideal_for_personal_flows')}</li>
                <li>{t('not_visible_to_others')}</li>
                <li>{t('can_share_with_workspace')}
                  <ul>
                    <li>{t('agent_visible_to_team')}</li>
                    <li>{t('its_utils_to_your_agents')}</li>
                    <li>{t('activate_from_capabilities_tab')}</li>
                  </ul>
                </li>
              </ul>
              <div className={styles.card}>
                <GreenExclamationIcon />
                <div className={styles.cardContent}>
                  <p>{t('remember_private_agent_dont_be_use_others_users')}</p>
                </div>
              </div>
            </li>
            <li>
              <span className={styles.semibold}>{t('public_community')}</span>
              <ul>
                <li>{t('published_in_marketplace')}</li>
                <li>{t('any_user_can_find_try_save')}</li>
                <li>{t('can')}
                  <ul>
                    <li>{t('monetize_with_payment_or_subscription')}</li>
                    <li>{t('protect_with_access_key')}</li>
                    <li>{t('add_access_key_optional')}</li>
                  </ul>
                </li>
              </ul>
            </li>
          </ol>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>
                {t('in_explore_community_discover_agents')}{' '}
                <a href="#" target="_blank">
                  {t('help_center_community')}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "best_practices_prompts" })} ref={(el) => registerSectionRef && registerSectionRef("best_practices_prompts")(el)}>
          <h3>{t('best_practices_prompts')}</h3>
          <ul>
            <li>{t('be_clear_and_specific')}</li>
            <li>{t('define_output_format')}</li>
            <li>{t('use_table_document_variables')}</li>
            <li>{t('reuse_prompt_templates')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('tip_create_prompt_agent')}</p>
            </div>
          </div>
        </section>

        <section {...(!removeIds && { id: "effectivePromptExamples" })} ref={(el) => registerSectionRef && registerSectionRef("effectivePromptExamples")(el)}>
          <h3>{t('effective_prompt_examples')}</h3>
          <ul>
            <li>{t('action_source_condition_output')}</li>
            <li>{t('summarize_translate')}</li>
            <li>{t('classification')}</li>
            <li>{t('generation_with_format')}</li>
            <li>{t('chained_actions')}</li>
            <li>{t('comparison_analysis')}</li>
            <li>{t('simulation')}</li>
          </ul>
          <div className={styles.card}>
            <GreenExclamationIcon />
            <div className={styles.cardContent}>
              <p>{t('tip_always_request_output_format')}</p>
            </div>
          </div>
        </section>
      </div>

      <div>
        <RedirectionCategoryHelp
          SelectedCategory={"agents"}
          articles={articles}
        />
      </div>
    </div>
  );
};

export default ContactManagement;