# Changelog

## [0.52.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.51.0...v0.52.0) (2026-12-30)


### ⚠ BREAKING CHANGES

* **api:** 167 breaking changes to the SDK surface.
    - `422` error response of `organizations.regions` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.models` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.domains` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.listAssets` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.getPersonas` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.list` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.list` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.topics` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.tags` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.prompts` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.assets` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.getCategoryPersonas` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.createPrompts` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.updatePrompts` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.updatePromptStatus` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.retrieveRegions` changed from `http_validation_error` to `application/json`.
    - `422` error response of `organizations.categories.getCitationCategories` changed from `http_validation_error` to `application/json`.
    - `422` error response of `prompts.answers` changed from `http_validation_error` to `application/json`.
    - `422` error response of `prompts.answersV2` changed from `http_validation_error` to `application/json`.
    - `422` error response of `prompts.streamAnswersV2` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.citations` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.visibility` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.sentiment` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.sentimentV2` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.getReferralsReport` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.getBotsReport` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.queryFanouts` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.streamCitations` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.streamVisibility` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.streamSentiment` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.streamCitationsV2` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.streamVisibilityV2` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.streamSentimentV2` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.streamQueryFanouts` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.getReferralsReportV2` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.getBotsReportV2` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.queryVisibility` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.queryCitations` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.querySentiment` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.queryQueryFanouts` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.webSearchResults.query` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.webSearchResults.stream` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.shopping.brands` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.shopping.streamBrands` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.shopping.products` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.shopping.streamProducts` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.shopping.merchants` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.shopping.streamMerchants` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.shopping.triggerRate` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.shopping.streamTriggerRate` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createOverview` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createBreakdown` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createCitationAnalysis` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createTopicIds` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createInaccurateThemes` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createInaccurateClusters` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createInaccuracyDrivers` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createTopInaccurateClaims` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createClaimBreakdown` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createClaimCitations` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createClusterExampleRuns` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createClusterVerificationPairs` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.accuracy.createFactcheckSetupStatus` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.factcheck.queryScores` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.factcheck.streamScores` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.factcheck.claims.queryClaims` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.factcheck.claims.streamClaims` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.social.youtube.getChannels` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.social.youtube.getVideos` changed from `http_validation_error` to `application/json`.
    - `422` error response of `reports.social.youtube.getSummary` changed from `http_validation_error` to `application/json`.
    - `422` error response of `content.optimization.list` changed from `http_validation_error` to `application/json`.
    - `422` error response of `content.optimization.retrieve` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.list` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.retrieve` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.create` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.publish` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.update` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.retrieveGraph` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.runs.create` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.runs.retrieve` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.nodeTypes.list` changed from `http_validation_error` to `application/json`.
    - `422` error response of `agents.nodeTypes.retrieveSchema` changed from `http_validation_error` to `application/json`.
    - `422` error response of `knowledgeBases.list` changed from `http_validation_error` to `application/json`.
    - `422` error response of `knowledgeBases.search` changed from `http_validation_error` to `application/json`.
    - `422` error response of `knowledgeBases.documents.create` changed from `http_validation_error` to `application/json`.
    - `422` error response of `knowledgeBases.documents.update` changed from `http_validation_error` to `application/json`.
    - `422` error response of `knowledgeBases.documents.delete` changed from `http_validation_error` to `application/json`.
    - `422` error response of `knowledgeBases.folders.create` changed from `http_validation_error` to `application/json`.
    - `422` error response of `knowledgeBases.folders.delete` changed from `http_validation_error` to `application/json`.
    - `422` error response of `projects.list` changed from `http_validation_error` to `application/json`.
    - Removed body field `category_id` from `projects.create`.
    - Removed body field `title` from `projects.create`.
    - Removed body field `project_name` from `projects.create`.
    - Removed body field `focus` from `projects.create`.
    - Removed body field `topics` from `projects.create`.
    - Removed body field `attachments` from `projects.create`.
    - Removed body field `generation_context` from `projects.create`.
    - Removed request body from `projects.create`.
    - Response of `projects.create` changed from `project_generation_response` to an unnamed `application/json` body.
    - `422` error response of `projects.create` changed from `http_validation_error` to `application/json`.
    - Response of `projects.retrieve` changed from `project_detail_response` to `profound_projects_models_project_detail_response`.
    - `422` error response of `projects.retrieve` changed from `http_validation_error` to `application/json`.
    - `422` error response of `projects.delete` changed from `http_validation_error` to `application/json`.
    - `422` error response of `projects.getStatus` changed from `http_validation_error` to `application/json`.
    - Response of `projects.archive` changed from `project_response` to `profound_projects_models_project_response`.
    - `422` error response of `projects.archive` changed from `http_validation_error` to `application/json`.
    - Response of `projects.unarchive` changed from `project_response` to `profound_projects_models_project_response`.
    - `422` error response of `projects.unarchive` changed from `http_validation_error` to `application/json`.
    - Removed query param `category_id` from `projects.generations.list`.
    - Removed query param `status` from `projects.generations.list`.
    - Removed query param `limit` from `projects.generations.list`.
    - Removed query param `offset` from `projects.generations.list`.
    - Response of `projects.generations.list` changed from `list_project_generations_response` to an unnamed `application/json` body.
    - `422` error response of `projects.generations.list` changed from `http_validation_error` to `application/json`.
    - Removed query param `category_id` from `projects.generations.retrieve`.
    - Response of `projects.generations.retrieve` changed from `project_generation_status_response` to an unnamed `application/json` body.
    - `422` error response of `projects.generations.retrieve` changed from `http_validation_error` to `application/json`.
    - `422` error response of `projects.tasks.list` changed from `http_validation_error` to `application/json`.
    - `422` error response of `projects.tasks.create` changed from `http_validation_error` to `application/json`.
    - `422` error response of `projects.tasks.retrieve` changed from `http_validation_error` to `application/json`.
    - `422` error response of `projects.tasks.update` changed from `http_validation_error` to `application/json`.
    - `422` error response of `projects.tasks.delete` changed from `http_validation_error` to `application/json`.
    - `422` error response of `projects.tasks.updateStatus` changed from `http_validation_error` to `application/json`.
    - `422` error response of `integrations.list` changed from `http_validation_error` to `application/json`.
    - `422` error response of `documents.create` changed from `http_validation_error` to `application/json`.
    - `422` error response of `documents.list` changed from `http_validation_error` to `application/json`.
    - `422` error response of `documents.retrieve` changed from `http_validation_error` to `application/json`.
    - `422` error response of `documents.update` changed from `http_validation_error` to `application/json`.
    - `422` error response of `documents.delete` changed from `http_validation_error` to `application/json`.
    - `422` error response of `documents.replaceContent` changed from `http_validation_error` to `application/json`.
    - `422` error response of `ads.openaiAds.adAccount.retrieveInsights` changed from `http_validation_error` to `application/json`.
    - `422` error response of `promptVolumes.volume.onTheFly` changed from `http_validation_error` to `application/json`.
    - `422` error response of `promptVolumes.intents.onTheFly` changed from `http_validation_error` to `application/json`.
    - Property `accuracy_citation_analysis_query.clean_href` validation changed (`minLength` none → `1`).
    - Property `analysis_type_filter.value` type changed from `enum(visibility | sentiment | sentiment_v2 | …) | Array<enum(visibility | sentiment | sentiment_v2 | …)>` to `enum(visibility | sentiment | accuracy) | Array<enum(visibility | sentiment | accuracy)>`.
    - Property `category_with_organization.organization` type changed from `organization` to `organization | null`.
    - Property `create_prompt_input.analysis_types` type changed from `Array<enum(visibility | sentiment | sentiment_v2 | …)> | null` to `Array<enum(visibility | sentiment | accuracy)> | null`.
    - Property `otf_intent_shares_query.keyword` validation changed (`minLength` none → `1`).
    - Property `otf_volume_request.keyword` validation changed (`minLength` none → `1`).
    - Property `prompt.created_at` type changed from `string<date-time>` to `string`.
    - Property `prompt.updated_at` type changed from `string<date-time>` to `string`.
    - Property `prompt_update_preview.platforms` type changed from `named_resource_diff_list | null` to `prompt_platform_diff_list | null`.
    - Property `query_fanouts_v2_query.sort` type changed from `app_routes_v2_answer_engine_insights_reports_query_fanouts_sort_spec | null` to `external_api_routes_v2_answer_engine_insights_reports_query_fanouts_sort_spec | null`.
    - Property `sentiment_v2_query.sort` type changed from `app_routes_v2_answer_engine_insights_reports_sentiment_sort_spec` to `external_api_routes_v2_answer_engine_insights_reports_sentiment_sort_spec`.
    - Property `update_prompt_input.analysis_types` type changed from `Array<enum(visibility | sentiment | sentiment_v2 | …)> | null` to `Array<enum(visibility | sentiment | accuracy)> | null`.
    - Property `visibility_v2_query.sort` type changed from `app_routes_v2_answer_engine_insights_reports_visibility_sort_spec` to `external_api_routes_v2_answer_engine_insights_reports_visibility_sort_spec`.
    - Property `volume_response_info.query` type changed from `object | null` to `Record<string, profound_core_models_json_json_value> | null`.
    - Removed schema `analysis_type`.
    - Removed schema `create_project_request`.
    - Removed schema `http_validation_error`.
    - Removed schema `list_project_generations_response`.
    - Removed schema `project`.
    - Removed schema `project_attachment`.
    - Removed schema `project_detail`.
    - Removed schema `project_detail_response`.
    - Removed schema `project_generation`.
    - Removed schema `project_generation_context`.
    - Removed schema `project_generation_context_item`.
    - Removed schema `project_generation_date_range`.
    - Removed schema `project_generation_response`.
    - Removed schema `project_generation_status`.
    - Removed schema `project_generation_status_response`.
    - Removed schema `project_response`.
    - Removed schema `validation_error`.
    - Removed schema `app_routes_v2_answer_engine_insights_reports_query_fanouts_sort_spec`.
    - Removed schema `app_routes_v2_answer_engine_insights_reports_sentiment_sort_spec`.
    - Removed schema `app_routes_v2_answer_engine_insights_reports_visibility_sort_spec`.

### Features

* **api:** update SDK surface (25 changes) ([4ffae04](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4ffae048def16f0f32f4be2d3750dfce4b896328))
* **api:** update SDK surface (288 changes) ([5d8c39b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5d8c39b4353473d5f6751de09ce147d7205ed8f3))


### Chores

* **api:** regenerate SDK ([38436fd](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/38436fd5faeddd9c1e8fd33bb916a7e3bfa98346))

## [0.51.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.50.0...v0.51.0) (2026-09-25)


### ⚠ BREAKING CHANGES

* **api:** 3 breaking changes to the SDK surface.
    - Property `bot_provider_filter.value` type changed from `enum(openai | anthropic | chatgpt | …) | Array<enum(openai | anthropic | chatgpt | …)>` to `enum(openai | anthropic | chatgpt | …) | Array<enum(openai | anthropic | chatgpt | …)>`.
    - Property `otf_intent_shares_query.platforms` type changed from `Array<string>` to `Array<enum(chatgpt.com | gemini.google.com | perplexity.ai)>`.
    - Property `otf_volume_request.platforms` type changed from `Array<string>` to `Array<enum(chatgpt.com | gemini.google.com | perplexity.ai)>`.

### Features

* **api:** update property bot_provider_filter.value (+21 more changes) ([698c838](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/698c838f300f4beb8753b2f728d71afbbd5df5b1))

## [0.50.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.49.1...v0.50.0) (2026-09-22)


### ⚠ BREAKING CHANGES

* **api:** 3 breaking changes to the SDK surface.
    - Property `bot_provider_filter.value` type changed from `enum(openai | anthropic | chatgpt | …) | Array<enum(openai | anthropic | chatgpt | …)>` to `enum(openai | anthropic | chatgpt | …) | Array<enum(openai | anthropic | chatgpt | …)>`.
    - Property `sentiment_v2_query.metrics` type changed from `Array<enum(positive_sentiment | negative_sentiment | occurrence)> | null` to `Array<enum(positive_sentiment | negative_sentiment | occurrence | …)> | null`.
    - Property `app_routes_v2_answer_engine_insights_reports_sentiment_sort_spec.field` type changed from `enum(occurrence | positive_sentiment | negative_sentiment)` to `enum(occurrence | positive_sentiment | negative_sentiment | …)`.
* **api:** 4 breaking changes to the SDK surface.
    - Serialization or defaults of query param `order_by` on `organizations.categories.prompts` changed.
    - Serialization or defaults of query param `order_dir` on `organizations.categories.prompts` changed.
    - Serialization or defaults of query param `version` on `agents.retrieve` changed.
    - Serialization or defaults of query param `version` on `agents.retrieveGraph` changed.
* **api:** 54 breaking changes to the SDK surface.
    - Property `accuracy_breakdown_query.limit` type changed from `integer` to `integer`.
    - Property `accuracy_breakdown_query.offset` type changed from `integer` to `integer`.
    - Property `answers_v2_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `answers_v2_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `citations_v2_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `citations_v2_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `claim_citations_query.limit` type changed from `integer` to `integer`.
    - Property `claim_citations_query.offset` type changed from `integer` to `integer`.
    - Property `cluster_example_runs_query.limit` type changed from `integer` to `integer`.
    - Property `cluster_example_runs_query.offset` type changed from `integer` to `integer`.
    - Property `create_project_task_request.impact` type changed from `integer | null` to `integer | null`.
    - Property `cursor_pagination.limit` type changed from `integer` to `integer`.
    - Property `factcheck_claims_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `factcheck_claims_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `factcheck_scores_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `factcheck_scores_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `inaccuracy_drivers_query.limit` type changed from `integer` to `integer`.
    - Property `inaccurate_clusters_query.limit` type changed from `integer` to `integer`.
    - Property `inaccurate_clusters_query.offset` type changed from `integer` to `integer`.
    - Property `inaccurate_themes_query.limit` type changed from `integer` to `integer`.
    - Property `inaccurate_themes_query.offset` type changed from `integer` to `integer`.
    - Property `pagination.limit` type changed from `integer` to `integer`.
    - Property `pagination.offset` type changed from `integer` to `integer`.
    - Property `project.task_count` type changed from `integer` to `integer`.
    - Property `project.new_task_count` type changed from `integer` to `integer`.
    - Property `project.version_count` type changed from `integer` to `integer`.
    - Property `project_attachment.size_bytes` type changed from `integer` to `integer`.
    - Property `project_detail.task_count` type changed from `integer` to `integer`.
    - Property `project_detail.new_task_count` type changed from `integer` to `integer`.
    - Property `project_detail.version_count` type changed from `integer` to `integer`.
    - Property `project_list_item.task_count` type changed from `integer` to `integer`.
    - Property `project_list_item.new_task_count` type changed from `integer` to `integer`.
    - Property `project_task.impact` type changed from `integer | null` to `integer | null`.
    - Property `project_task_detail.impact` type changed from `integer | null` to `integer | null`.
    - Property `query_fanouts_v2_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `query_fanouts_v2_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `search_knowledge_base_request.top_k` type changed from `integer` to `integer`.
    - Property `sentiment_v2_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `sentiment_v2_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `shopping_brands_v2_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `shopping_brands_v2_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `shopping_merchants_v2_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `shopping_merchants_v2_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `shopping_products_v2_query.competitor_limit` type changed from `integer` to `integer`.
    - Property `shopping_products_v2_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `shopping_products_v2_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `shopping_trigger_rate_v2_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `shopping_trigger_rate_v2_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `top_inaccurate_claims_query.limit` type changed from `integer` to `integer`.
    - Property `update_project_task_request.impact` type changed from `integer | null` to `integer | null`.
    - Property `visibility_v2_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `visibility_v2_query.max_results` type changed from `integer | null` to `integer | null`.
    - Property `youtube_channels_query.limit` type changed from `integer | null` to `integer | null`.
    - Property `youtube_videos_query.limit` type changed from `integer | null` to `integer | null`.

### Features

* **api:** add operation promptVolumes.volume.onTheFly (+8 more changes) ([701be02](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/701be02fd44b517394c8e107fe0e166ebf09d754))
* **api:** update property bot_provider_filter.value (+11 more changes) ([4b6e82c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4b6e82c650d53c1801b0f0b23d17a4faa849e7b0))
* **api:** update SDK surface (5 changes) ([cd864c9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/cd864c9ff04a1733d47919603e4bc417c04cba27))
* **api:** update SDK surface (55 changes) ([66645a8](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/66645a80e0e134751d401676abba8cfc4b3f1dc1))


### Chores

* **api:** regenerate SDK ([48d8362](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/48d8362580be14f4359ad2e8c7bdc2d99608e13a))
* **api:** update generated SDK content ([5f72bab](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5f72bab99988243c1d8252467d8b81399fbf74e1))

## [0.49.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.49.0...v0.49.1) (2026-08-27)


### Chores

* **api:** update generated SDK content ([da2733d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/da2733d9cfd58f6dfd92a7d728b080d9fa52d27b))

## [0.49.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.48.0...v0.49.0) (2026-08-27)


### ⚠ BREAKING CHANGES

* **api:** 2 breaking changes to the SDK surface.
    - Removed schema `shopping_rows_response`.
    - Removed schema `profound_shopping_api_asset_name_filter`.
* **api:** 2 breaking changes to the SDK surface.
    - Removed schema `shopping_rows_response`.
    - Removed schema `profound_shopping_api_asset_name_filter`.

### Features

* **api:** remove schema shopping_rows_response (+2 more changes) ([f4cf1e3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f4cf1e372904980a6f9c8c50030fd53141231208))
* **api:** remove schema shopping_rows_response (+2 more changes) ([#90](https://github.com/cooper-square-technologies/profound-typescript-sdk/issues/90)) ([fdce778](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fdce77862e948f1dc5c436a3e24a110cd13935ec))


### Chores

* **api:** regenerate SDK ([8f0425e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8f0425e92b6c1dd6d59cad3631d1610ac0682f1e))
* **api:** regenerate SDK ([b639621](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b63962122d230a08361026e90bb9bb565b5a0978))

## [0.48.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.47.0...v0.48.0) (2026-08-20)

We've changed how this SDK is generated, so there may be slight differences from 0.47.0 — see [api.md](./api.md) for the current surface.


### Changes

* **api:** the v1 shopping reports (`POST /v1/reports/shopping/*`) are superseded by their v2 equivalents (`POST /v2/reports/shopping/*`); `POST /v1/logs/raw` and `POST /v1/logs/raw/bots` are no longer exposed.
* **api:** added factcheck (`/v2/reports/factcheck`), YouTube social, projects, documents, integrations, and OpenAI ads insights endpoints.
* **api:** regenerated the SDK ([18c978f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/18c978ffafe6ddf12c5afbafe27d4e1ee30b121a))

## 0.47.0 (2026-06-30)

Full Changelog: [v0.46.0...v0.47.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.46.0...v0.47.0)

### Features

* **api:** add dev enviroment ([1dd441e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1dd441e9ee89c64dab78deb39c6414408656b58f))
* **api:** added filters and web search results ([4f10aeb](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4f10aeb7babc128ac6e62b59d89c5acb017985a1))
* **api:** api update ([9543c53](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9543c53851a77fd16a0965c4fa1ebffc9ef73c95))
* **api:** api update ([bef75d4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/bef75d4850e824d4b4b708b43942306f54b8f36c))
* **api:** api update ([7cb4e39](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7cb4e39b8ef8002fd2b4b7797e3c4a61c8be6d99))
* **api:** api update ([3382ebc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3382ebcc47ea0d5e42b1ef6d744fbdd45ca1551d))
* **api:** api update ([d6e824e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d6e824ef78c2b56cfed6428a9a60db6d360438d3))
* **api:** api update ([5359349](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5359349359a6332c011a03e4fe2823c6ee8515c4))
* **api:** api update ([23efeef](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/23efeef3b3609d9ad5697d802083b38d2e5c8a30))
* **api:** api update ([f632923](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f6329237194620abda0b420237a811585d1158a3))
* **api:** api update ([283168d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/283168d0720e14c5640f297dd65ad7aa7440a5d1))
* **api:** api update ([580aeb9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/580aeb9f56e11a34197bd7c8b923f949bb60c189))
* **api:** api update ([e5b2669](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e5b2669068884f58aede3629ff03392c1dead90b))
* **api:** api update ([f343d9f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f343d9f53eb77c9740035d731b0b85d9f03abaad))
* **api:** api update ([3064c6e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3064c6ec46ecb8c4f953122194375949850d6205))
* **api:** api update ([7d6f7f2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7d6f7f2d331aed34b4952179d8943b367ffb13fe))
* **api:** api update ([82288ee](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/82288eec9b13b54ce24c0fe073bfaf5fc515988a))
* **api:** api update ([5cab72a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5cab72aa26fbea19698f4c92fea5064d226f88eb))
* **api:** api update ([6601046](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/66010465cc5548fb85f429ff5263ae4cfada0665))
* **api:** api update ([5659fb9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5659fb98644ba72b001ea5a55447308071b8bb21))
* **api:** api update ([28ab8e6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/28ab8e6c75f44654925ec55d70184522aa2a7cb8))
* **api:** api update ([6f8d749](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6f8d7494399ccdbd085b8c73a2ce541b67496dd6))
* **api:** api update ([000258c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/000258cf7e449fa658a6030765452dc9f453e505))
* **api:** api update ([e47508a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e47508a3726946808c20ca2ea938f3719fa83264))
* **api:** api update ([c2386a5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c2386a54eab02ebc9ab3d076af21a98ced69af9c))
* **api:** api update ([79f0989](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/79f09895237a049e2b9ad9617a84f801ed4c853d))
* **api:** api update ([3a3e300](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3a3e300db0dc57cffde244b83e63dd2f7ccfc3eb))
* **api:** api update ([ab7c6e8](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ab7c6e8e7caa093767bf6bf5589c019be66f02be))
* **api:** api update ([ef9534e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ef9534e40d2a392376dd0140c11d46e61ed1d2ce))
* **api:** api update ([5cc85c1](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5cc85c1fd65fdb5a67a37366eead06b0b4bcc37f))
* **api:** api update ([749a544](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/749a544ce4c98ff431bcf68c4da00ebc46b8324c))
* **api:** configure `array_format` ([2695241](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/269524144024ef1a5059385be30f01199d9a6400))
* **api:** manual updates ([2197238](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2197238c7fe9f6bf312d84a4a2fdc5a838c12fc4))
* **api:** manual updates ([0e2d898](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0e2d89870eb4c8f8970468794beccceae42c0ce1))
* **api:** manual updates ([79fbd96](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/79fbd9624660bbb3f822cfef921fd51fcb202a39))
* **api:** manual updates ([a9f6523](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a9f65233b6fd95143315cb153f3fad2e4ed81e8d))
* **api:** manual updates ([e47050c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e47050c29d01c600a722c4030e9ad9ebddb0ad96))
* **api:** release v2 routes ([641737d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/641737da69bf40a70d9d50a423493591508dcd25))
* **api:** shopping ([4e830c5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4e830c5b9dee952af8c129d9e50ca17c7c39b70d))


### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([3b36a67](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3b36a67956dd5456ae6c5d6585d80789deca8e27))
* **mcp:** use `pure-lockfile` when building mcp server ([abe3aa4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/abe3aa41b07a0dbcc3a525514af1ea9ed58b3324))
* **typescript:** upgrade tsc-multi so that it works with Node 26 ([9af561d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9af561da0701a22c8d5a19d816b92dd40fa79a3d))


### Chores

* **internal:** fix MCP cloudflare worker initialization ([028657d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/028657d6dfdcee287e843bcda464e69caf275c67))
* **internal:** version bump ([18da1f3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/18da1f30923a61115be672f12d6f4b4c20551b61))
* redact api-key headers in debug logs ([abad494](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/abad494a905cfcdbdb685cb13c8247771ec5cd53))
* **tests:** remove redundant File import ([01aaba1](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/01aaba1a31525c8f8598348b47f4b93b736f8b3e))


### Documentation

* update http mcp docs ([f4bc295](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f4bc29550f143ebba313d154aaec1cc76d13eaa7))

## 0.46.0 (2026-05-04)

Full Changelog: [v0.45.0...v0.46.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.45.0...v0.46.0)

### Features

* **api:** dual auth yml ([3a3a334](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3a3a334c46948c1b3a36a7690ef44e3ef84270fc))
* **api:** update package name mcp - rollback package manager to yarn ([f97a387](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f97a387a3d5e0126b879088deb91c072524df531))


### Chores

* **internal:** version bump ([2c74d97](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2c74d976f80af17451479a301b2b1d0412a82607))

## 0.45.0 (2026-05-01)

Full Changelog: [v0.44.1...v0.45.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.44.1...v0.45.0)

### Features

* **api:** add streaming and knowledge base ([1ff54a2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1ff54a2cc85b6590fe83b05deab1e1088f97b0cc))
* **api:** api update ([8b933b7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8b933b7e27df82ef22d9bb0911fc756c3b41877f))


### Chores

* **internal:** fix MCP cloudflare worker builds ([e2b0fbd](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e2b0fbd81d135c0a2598ef967cfcfa59f979cfc1))
* **internal:** version bump ([3d0ac7d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3d0ac7d342c97ec8b42e204f9e539a8c76924f74))

## 0.44.1 (2026-04-29)

Full Changelog: [v0.44.0...v0.44.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.44.0...v0.44.1)

### Chores

* avoid formatting file that gets changed during releases ([98a28fc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/98a28fca020a925bb07713f194cd6277fdfa08ce))

## 0.44.0 (2026-04-29)

Full Changelog: [v0.43.1...v0.44.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.43.1...v0.44.0)

### Features

* **api:** api update ([0ee8a74](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0ee8a74330763ec8485e52d96e9393f5eabc106f))
* **api:** api update ([81aa7e9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/81aa7e9d740dc67a7f0428bb90443ac319ff8a5c))
* **api:** api update ([10ae397](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/10ae3974d116636c7396367af7a02d8a911518c8))
* **api:** package rename, enable trusted publishing ([817673d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/817673ddfd0a777921a8f28afe966868ecec43e8))
* **api:** package rename, enable trusted publishing ([412111a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/412111a26ab6e3045675d40aca0561c5f0f8af75))
* **api:** shared `AnalysisTypeFilter` ([eb14a71](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/eb14a71c862a5c0bcdaaf9fdab375edcc259be3e))
* support setting headers via env ([4c324e3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4c324e3c6187da694a87b67d90b128cfff6dc8e5))


### Bug Fixes

* **mcp:** update cloudflare worker imports to renamed packages ([9f3fae6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9f3fae6aaed2c4170b685fa4acc21ad7266c89ad))
* **mcp:** update cloudflare worker imports to renamed packages ([d62dc58](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d62dc58081074621ccd9d99f5e6ae3acbff2dfce))


### Chores

* **format:** run eslint and prettier separately ([b997ec6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b997ec60c8db59630ffc1a6c7df8361c1da8f8fb))
* **formatter:** run prettier and eslint separately ([6e60c56](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6e60c5678057ee496ef8592911c05af2d2a36678))
* ignore manifest.json in prettier ([de580fb](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/de580fb18072169c744437b31926572ddd31c382))
* ignore manifest.json in prettier ([a93a999](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a93a99936833a670d9c77cf981517c3beaebd440))
* **internal:** codegen related update ([9962d39](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9962d39dd271bf59b3cd6c4d4bd1025d58d04cf9))

## 0.43.1 (2026-04-24)

Full Changelog: [v0.43.0...v0.43.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.43.0...v0.43.1)

### Chores

* restructure docs search code ([d9d610e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d9d610e944072abd664ce1a48d1fad594fed765d))

## 0.43.0 (2026-04-23)

Full Changelog: [v0.42.0...v0.43.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.42.0...v0.43.0)

### Features

* **api:** add organizations and prompts methods ([cbabe29](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/cbabe297fbe0d105cae58137178f1eb5d226dd79))
* **api:** api update ([6b413d6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6b413d60361a0a0a097d6486a707ac8fba013826))
* **api:** api update ([b112967](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b1129678a61b40b8feea0734c9af5d4ac13863c8))


### Chores

* **internal:** more robust bootstrap script ([ed34885](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ed348853834648b308c308170c0b2fbd328c162e))

## 0.42.0 (2026-04-18)

Full Changelog: [v0.41.0...v0.42.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.41.0...v0.42.0)

### Features

* **api:** api update ([d7cd8ff](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d7cd8ff4b7aa84c854c02c0a7e7b6f01bad4c35f))
* **filter:** add region name ([748cd32](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/748cd327d74c8d5fb16ba23a46063f374edde85c))

## 0.41.0 (2026-04-15)

Full Changelog: [v0.40.0...v0.41.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.40.0...v0.41.0)

### Features

* **api:** add agent api methods ([b87c35a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b87c35a43b011ac03cd028c730ef7c1c4678abda))
* **api:** api update ([a9c86ab](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a9c86abbefabc321aab10bda1e4d143afdb2719f))
* **api:** change start_run to just agents.runs.run(...) ([6417e91](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6417e919388078ccf42532e8e8a96a2ff6244196))
* **api:** switch agents.runs.run to .create ([5d5f651](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5d5f6517c37ae4386c4edc0d86aef0504ade17fc))

## 0.40.0 (2026-04-14)

Full Changelog: [v0.39.0...v0.40.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.39.0...v0.40.0)

### Features

* **api:** api update ([d84e46e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d84e46e3e509376fc630f232e1d1058041de5fc1))
* **api:** api update ([647eecb](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/647eecb67828c7d94f1d38a979c77225fcb995d6))


### Chores

* **internal:** codegen related update ([76bc28f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/76bc28f412928f907eb2d785829b3e4fbdc73b4c))

## 0.39.0 (2026-04-10)

Full Changelog: [v0.38.0...v0.39.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.38.0...v0.39.0)

### Features

* **prompt-volumes:** remove ([5fdabcc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5fdabcc2c2121e605cdf55206f60a6d4410f5434))


### Chores

* **internal:** show error causes in MCP servers when running in local mode ([29f350d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/29f350db63a38b6b0f28171397fe47a9af4a7aca))

## 0.38.0 (2026-04-08)

Full Changelog: [v0.37.2...v0.38.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.37.2...v0.38.0)

### Features

* **api:** api update ([0dfbb2e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0dfbb2e44bb97a9870fd506e103e51be3872320e))
* **api:** shared `TagNameFilter` ([8d52454](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8d524545fd217b684f887af197702d3452441b07))


### Chores

* **internal:** codegen related update ([0e05446](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0e05446ffbcd07ceeb02a9d49415174c145ee1d4))
* **internal:** fix MCP server import ordering ([4a46d9c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4a46d9c51c626253d48531adfc69f9cb1a80e8e1))
* **mcp-server:** increase local docs search result count from 5 to 10 ([cdd0363](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/cdd036365f1c377a991b65762fd821328f345813))

## 0.37.2 (2026-04-03)

Full Changelog: [v0.37.1...v0.37.2](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.37.1...v0.37.2)

### Bug Fixes

* **mcp-server:** enhance logger configuration and handle optional clientConfig ([c614b4a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c614b4ae09436e14cdb62a30274eb14953c08b61))

## 0.37.1 (2026-04-03)

Full Changelog: [v0.37.0...v0.37.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.37.0...v0.37.1)

### Bug Fixes

* **mcp-server:** update cloudflare worker imports for current profound-mcp API ([668b5ec](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/668b5eca32128d14db116111b4544d844a522187))
* **mcp-server:** use McpServer instead of deprecated Server ([b0253a2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b0253a22d7ab3194ea785a16147ba3f4bede4b3a))

## 0.37.0 (2026-04-02)

Full Changelog: [v0.36.0...v0.37.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.36.0...v0.37.0)

### Features

* **api:** api update ([a36f9be](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a36f9be39f5d383025fdec914c9ba10a63a977af))
* **api:** api update ([044385b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/044385b8eed3c3e94b7b5ec09ea609a5e56769eb))
* **api:** api update ([9a0b7a5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9a0b7a5d2cc3123248033f78b201f7fa5874aa5e))
* **api:** api update ([0c9d316](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0c9d3161cb2274fa32d9746ea4b45426ea3e6ba3))
* **api:** api update ([0ab418b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0ab418b4faf7776d082eca6284d88aec68c74819))
* **api:** api update ([5d33732](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5d33732eb87b682e26d2f3f0a3bcf036b0256067))
* **api:** api update ([2092b1b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2092b1bc1c8b15242f98ebb89796da5f787660a0))


### Chores

* **internal:** fix MCP docker image builds in yarn projects ([28a1945](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/28a19458bcfe897c8aad9718de374a4d92340254))
* **internal:** improve local docs search for MCP servers ([aabe58f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/aabe58f0fd4cb4e16047efe03ce0d1d4de1c6e13))
* **internal:** support type annotations when running MCP in local execution mode ([60725a5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/60725a5cf63c0d8b67665f102ed9a328b7af7465))
* **internal:** use link instead of file in MCP server package.json files ([e10e7d2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e10e7d2ded618a8e55cd79a5f1c109d4661eac57))
* **mcp-server:** log client info ([4c5c907](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4c5c907728b536ca0c48bf38a259909046fe7408))

## 0.36.0 (2026-03-30)

Full Changelog: [v0.35.1...v0.36.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.35.1...v0.36.0)

### Features

* **api:** api update ([91922ec](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/91922ec4ed91bbbf16cd54d24dc1524b4e576582))
* **api:** bots and referrals reports v2 ([f7a3430](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f7a343066160194e3c269e0b1500e2fe2dd5d9d8))
* **api:** shared models ([a6fb9ed](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a6fb9edf666797847486e5c7d694f3324cfad8ce))


### Bug Fixes

* **mcp:** bump agents version in cloudflare worker MCP servers ([e824fed](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e824fedcc11560d785c82514890328ba3a27250d))


### Chores

* **ci:** escape input path in publish-npm workflow ([1a67217](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1a6721724d0be349da44ba145c9dbc4b050ea8c3))
* **internal:** codegen related update ([b6719d2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b6719d2fb6e953c0950d6511f032f4eac113f2ef))
* **internal:** improve local docs search for MCP servers ([e277b13](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e277b13ca6e2111b7e4d9ad7a1d3ae5c6859336b))
* **internal:** support custom-instructions-path flag in MCP servers ([c02987f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c02987f13ecc980f7ead7b78f354f60879496669))
* **internal:** support local docs search in MCP servers ([8680ef6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8680ef67690333982725177918d769972d46dab1))
* **mcp-server:** add support for session id, forward client info ([6c71d9a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6c71d9ab56fdfba943a9afd8217e495121f43033))

## 0.35.1 (2026-03-24)

Full Changelog: [v0.35.0...v0.35.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.35.0...v0.35.1)

### Chores

* **ci:** skip lint on metadata-only changes ([593a111](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/593a11140631cd4e94f5b5d877d4506163905c5d))

## 0.35.0 (2026-03-23)

Full Changelog: [v0.34.0...v0.35.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.34.0...v0.35.0)

### Features

* **api:** api update ([d9da1a0](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d9da1a0a562d2908fd89bd4ce68cc1f349fa7e3f))
* **api:** api update ([b6ff5fd](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b6ff5fdb0425b88d77fe889aba3452cfb0d2a350))
* **api:** api update ([ef4f506](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ef4f5065ee50401437e57b8cb84f821245565327))


### Chores

* **internal:** fix MCP server TS errors that occur with required client options ([73fc6a8](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/73fc6a80d2739c6334ed2fc165b7893d862c34d8))
* **internal:** update gitignore ([ea4f798](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ea4f798a2c4cb828611abd8614fb123fde079d22))

## 0.34.0 (2026-03-17)

Full Changelog: [v0.33.2...v0.34.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.33.2...v0.34.0)

### Features

* **api:** api update ([4216006](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4216006fbf523ea980c72c4738ca03934d5de600))

## 0.33.2 (2026-03-16)

Full Changelog: [v0.33.1...v0.33.2](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.33.1...v0.33.2)

### Chores

* **internal:** support x-stainless-mcp-client-permissions headers in MCP servers ([2235c51](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2235c51f00c4cd219ffdb0f1d3f3d65cf93120d5))

## 0.33.1 (2026-03-16)

Full Changelog: [v0.33.0...v0.33.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.33.0...v0.33.1)

### Chores

* **internal:** support x-stainless-mcp-client-envs header in MCP servers ([529b7ad](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/529b7ad1c84b92549f3e8b9495d8372e98c90282))
* **internal:** tweak CI branches ([81e7df9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/81e7df94e6a128e0af725effe4ec691694bc3a38))

## 0.33.0 (2026-03-13)

Full Changelog: [v0.32.1...v0.33.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.32.1...v0.33.0)

### Features

* **api:** updates models ([844eaa6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/844eaa610ca13753ff0273eeb5f24cd34c28e693))

## 0.32.1 (2026-03-13)

Full Changelog: [v0.32.0...v0.32.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.32.0...v0.32.1)

### Chores

* **internal:** make generated MCP servers compatible with Cloudflare worker environments ([f3509ba](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f3509ba631ab0e02a159635807d16919856ddc89))

## 0.32.0 (2026-03-13)

Full Changelog: [v0.31.2...v0.32.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.31.2...v0.32.0)

### Features

* **api:** api update ([d96119c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d96119ca383c171185eaf455150b223e03e8046e))


### Chores

* **internal:** bump @modelcontextprotocol/sdk, @hono/node-server, and minimatch ([1f97433](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1f974334a031e0de544b6f897ed14b9e10104152))
* use proper capitalization for WebSockets ([21803f7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/21803f74d82d3fdea4a69fe10eeff205623ce1b0))

## 0.31.2 (2026-03-10)

Full Changelog: [v0.31.1...v0.31.2](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.31.1...v0.31.2)

### Chores

* **internal:** update dependencies to address dependabot vulnerabilities ([0376b2e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0376b2ec02d1376e5215161b561a0fb727570e31))

## 0.31.1 (2026-03-07)

Full Changelog: [v0.31.0...v0.31.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.31.0...v0.31.1)

### Bug Fixes

* **client:** preserve URL params already embedded in path ([6b96528](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6b96528d7439bf425196941cac547e394435007f))
* fix request delays for retrying to be more respectful of high requested delays ([fb78500](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fb78500ab51a02c9e06e095c7426cacca57b9811))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([f7e34c2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f7e34c25617f7b9080e2a136c7c60542a9ef3a25))
* **mcp-server:** improve instructions ([e79f3d4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e79f3d4eafed6b3ad17f36285edc6ef96690cf4d))

## 0.31.0 (2026-03-04)

Full Changelog: [v0.30.0...v0.31.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.30.0...v0.31.0)

### Features

* **api:** api update ([880e39a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/880e39a47a7ff5a88469b8dc43fa8d3498755fa7))


### Chores

* **internal:** codegen related update ([bdc7580](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/bdc758052731177beb02f3e07ab30799fe70c6e1))
* **internal:** use x-stainless-mcp-client-envs header for MCP remote code tool calls ([d2ffbcf](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d2ffbcf7c4a741a5e96f58deaf472a0885dd55c6))
* **mcp-server:** return access instructions for 404 without API key ([41e037c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/41e037c9244848097bc46940ea4fe398e2238301))

## 0.30.0 (2026-03-01)

Full Changelog: [v0.29.2...v0.30.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.29.2...v0.30.0)

### Features

* **api:** api update ([5a702b2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5a702b2bc85191b914ee9194b723777126210fd9))
* **mcp:** add an option to disable code tool ([1a86238](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1a8623890ccb341b57a56c2de1eee781b6c585f4))


### Bug Fixes

* **mcp:** update prompt ([7a29549](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7a295496732e6733196123cf13bdc61314d809ee))


### Chores

* **internal:** move stringifyQuery implementation to internal function ([83349d7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/83349d7437eec6833cf5eb2ef0ed7e4571567ec3))

## 0.29.2 (2026-02-26)

Full Changelog: [v0.29.1...v0.29.2](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.29.1...v0.29.2)

### Chores

* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([305c0da](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/305c0da07e84d85c719f89b103e5d5df47f4f17c))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([84e9619](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/84e96191982fee87c34aeba0715caedcaa1171e8))

## 0.29.1 (2026-02-25)

Full Changelog: [v0.29.0...v0.29.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.29.0...v0.29.1)

### Chores

* **internal:** codegen related update ([ac1639f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ac1639fdc656642b18a158719232b54bef31dbcb))
* **internal:** make MCP code execution location configurable via a flag ([27362df](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/27362dfeb67b465dcd017b1692cc5983492c8cee))

## 0.29.0 (2026-02-24)

Full Changelog: [v0.28.0...v0.29.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.28.0...v0.29.0)

### Features

* **api:** api update ([7db74a6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7db74a60fc48e147de5dff8471ed917e0657d2eb))


### Bug Fixes

* **docs/contributing:** correct pnpm link command ([a439ad1](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a439ad1f5b83dcafef813d292270d952750e7593))


### Chores

* **internal:** update agents version ([558db37](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/558db375f7678391d314c612d70a86a455f3fc0f))
* **internal:** upgrade @modelcontextprotocol/sdk and hono ([f995f00](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f995f00aa5809af31b350486f19d41f61c36a094))

## 0.28.0 (2026-02-23)

Full Changelog: [v0.27.0...v0.28.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.27.0...v0.28.0)

### Features

* **api:** api update ([06713b9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/06713b96605a0aabd31db6e0aa89697f88f8839b))
* **api:** api update ([91d82d8](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/91d82d88bebda675bb5e966ca44abddbbf400772))
* **api:** api update ([3ae1171](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3ae1171b24609d3dcee08caa9ae5e168a03e58fb))

## 0.27.0 (2026-02-21)

Full Changelog: [v0.26.3...v0.27.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.26.3...v0.27.0)

### Features

* **api:** api update ([169488b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/169488b936b1f8f4da72051bdb7a7150da7bd391))
* **api:** api update ([6befe17](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6befe17ca671141c566e898f265184314c68d0f3))
* **api:** api update ([d54bbf0](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d54bbf028c8433362c86577d2932d6e8c9409659))

## 0.26.3 (2026-02-20)

Full Changelog: [v0.26.2...v0.26.3](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.26.2...v0.26.3)

### Bug Fixes

* **mcp:** initialize SDK lazily to avoid failing the connection on init errors ([d58bb6c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d58bb6ce77dbc1521d96c8970b65a0c6f3ea5227))


### Chores

* **internal:** remove mock server code ([d02883d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d02883d95e9d49f37a2d526cf9898734af7a6392))
* **mcp:** correctly update version in sync with sdk ([5a51eb0](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5a51eb085d2dfd1e25ea25abe85035cdcec60da2))
* update mock server docs ([8f1e2bb](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8f1e2bb3b6b01fcc78f81f873605a4fd9c49d8f0))

## 0.26.2 (2026-02-19)

Full Changelog: [v0.26.1...v0.26.2](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.26.1...v0.26.2)

### Chores

* **internal:** cache fetch instruction calls in MCP server ([f3c1482](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f3c14824f12aa91abab0e4c33b643f6fdb546b3b))

## 0.26.1 (2026-02-18)

Full Changelog: [v0.26.0...v0.26.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.26.0...v0.26.1)

### Chores

* **internal/client:** fix form-urlencoded requests ([e337cee](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e337ceea876d433c7d8ba6960383fed3f577951d))
* **internal:** allow setting x-stainless-api-key header on mcp server requests ([c305cea](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c305cea7bea8f7c7e603ed3a35f4ca5c4969ebbe))

## 0.26.0 (2026-02-16)

Full Changelog: [v0.25.2...v0.26.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.25.2...v0.26.0)

### Features

* **mcp:** allow to authenticate using `x-api-key` header ([e6aa4f2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e6aa4f2fd8f1c7ca5f76ece6ad1f7bb928476714))


### Bug Fixes

* **mcp:** go back button ([b0b716e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b0b716e082b91c90a5f93f5e6ae9ee4022978a1d))
* **mcp:** wrangler configuration ([c53a516](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c53a516722adff436ac15d11326e9fdd4021fc22))


### Documentation

* remove Stainless reference ([e8c47ea](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e8c47ea93ebb64fd435480a205faf666aceb9d67))


### Styles

* format ([340248a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/340248a1e7792d48d7ba524627659676200b0f51))

## 0.25.2 (2026-02-16)

Full Changelog: [v0.25.1...v0.25.2](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.25.1...v0.25.2)

### Chores

* remove custom code ([a551d11](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a551d1124d160af8f268fbef63de0cfa859b4cde))

## 0.25.1 (2026-02-16)

Full Changelog: [v0.25.0...v0.25.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.25.0...v0.25.1)

### Bug Fixes

* **mcp:** rename worker name ([20eefa5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/20eefa517993f24c72651e18e00b1e5a796acf13))

## 0.25.0 (2026-02-16)

Full Changelog: [v0.24.0...v0.25.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.24.0...v0.25.0)

### Features

* **api:** api update ([f5fddc1](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f5fddc1406e0bd1dbfeb44d14d1892c2dc9a890b))


### Chores

* **internal:** avoid type checking errors with ts-reset ([f0e1a42](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f0e1a426b6a16df07f42ff4fe8d04da9e5b64373))
* **internal:** improve layout of generated MCP server files ([3772448](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3772448cb05b90aa60aada850e9511431baafd6a))
* **mcp:** forward STAINLESS_API_KEY to docs search endpoint ([bdae83a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/bdae83a07c8a8f3ebc49d0f7d9a4133b65ca5d34))

## 0.24.0 (2026-02-10)

Full Changelog: [v0.23.0...v0.24.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.23.0...v0.24.0)

### Features

* **api:** api update ([549ae51](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/549ae51184543a42e65826b3111b5824e343519a))


### Chores

* **internal:** add health check to MCP server when running in HTTP mode ([334249e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/334249e5de1697f1911285283e04fca69b4ddc62))
* **internal:** allow basic filtering of methods allowed for MCP code mode ([9c6d4c3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9c6d4c3185de3540d90bfc94b7b438987ae0a297))
* **internal:** always generate MCP server dockerfiles and upgrade associated dependencies ([ed2da7f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ed2da7fbf43fed501700ccceb59c525dd70e3416))
* **internal:** upgrade hono ([f64b14d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f64b14d914314a06ae23b2a75db11b120b11944b))

## 0.23.0 (2026-02-06)

Full Changelog: [v0.22.0...v0.23.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.22.0...v0.23.0)

### Features

* **api:** `asset_name_filter` as shared model ([22bc184](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/22bc18457b7682b9ec98d35b09e98b31568307b7))
* **api:** api update ([bcac7b9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/bcac7b99d87e08daead3182cf7a73fce78fa525d))
* **api:** api update ([5101a40](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5101a403e9bc29825630ca549415d2975883dbe6))
* **api:** api update ([f75aa05](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f75aa058f5c1a121bd4fb120bbb450707743adad))
* **api:** api update ([3970d63](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3970d6353304d686cd0c6bc4b0e5996edf7ed181))
* **api:** api update ([0644c55](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0644c553b5e0b5c4438364d8ebf1cde605b81e76))
* **api:** api update ([9cc0209](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9cc0209f025989ff81028cdfd93da7d8c6e41532))
* **api:** api update ([fdffe90](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fdffe90d2dfffaf0ead80313c442eab448b94009))
* **api:** api update ([132f3cf](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/132f3cf48bcf72c5b4ab42e4c42ecdf9ddf8bae8))
* **api:** api update ([f8d8e54](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f8d8e545887a0c74431139a84da14f0160d4a9cc))
* **api:** api update ([9b69d9d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9b69d9d446966293bb710be38ddb6bf180b99436))
* **api:** api update ([133cf0f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/133cf0f45be2378b1024ac4a8279d9eeaf803e6e))
* **api:** api update ([aa842a2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/aa842a2348910a0a4898ea0165ab157ddd2c43fe))
* **api:** api update ([47b8331](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/47b833149f1eae7e520577edeed7b822fd9ac008))
* **api:** api update ([f5458cf](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f5458cf75342d1ddefb0ddf844a32758baf8afa2))
* **api:** api update ([5e0c973](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5e0c97380542f61f3d7bbab1a040ae023ff7ac55))
* **api:** api update ([6569ad3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6569ad3606a4c908f325a1564a2433da0d78e0d0))
* **api:** api update ([7396bcb](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7396bcb1dd34da50e3b6f6f74ba73bcbee156ed6))
* **api:** api update ([ec1ff05](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ec1ff05e541e548318c49f162269ba0f7d1e0add))
* **api:** api update ([c0cdacc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c0cdacc6f67d8756b0b2ac22df42daa8c911c56b))
* **api:** api update ([0fab2aa](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0fab2aaac05284aa56d463457832b55fe3c62c1e))
* **api:** api update ([d7b20cf](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d7b20cfb5eecbc974f0d66a8b0e10f522f8d26b8))
* **api:** api update ([156a616](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/156a616afbd6ebdc9c2915c62867f5a6d4c3fac1))
* **api:** api update ([81203c5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/81203c543678bbfd718c942a91e849bef760bf91))
* **api:** api update ([238cbcc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/238cbcc1e6b1ffa69d3d8d8e1dfec78f4d41398e))
* **api:** api update ([34403d8](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/34403d81c19b5d4ae37c1c5f6cdc61c1de90fecd))
* **api:** api update ([3868ee0](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3868ee0836c35ffa5f745642910429b02b634430))
* **api:** api update ([7df111d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7df111d4709b418c556b472ff925117f453ba750))
* **api:** api update ([d8a443f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d8a443f1c94846c3b763ffcc45c91278dd2fe756))
* **api:** api update ([1896f85](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1896f8526422e911ed1a26f9f8c09f523186ca58))
* **api:** api update ([fa9bbb7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fa9bbb771be30fb56c7ae1f5de5e43cd84f56a4a))
* **api:** api update ([d23076b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d23076b59e07f7fa49ba0ac8a85af1b5c2156d0b))
* **api:** api update ([5057f51](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5057f51b9d28963430ad18615a5c0986a1833631))
* **api:** api update ([f09d29c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f09d29ca259d689f4068ff73ddc128d7a4dd4896))
* **api:** api update ([7fb1396](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7fb1396bfa4eb85bf8bdfee638631a2b04556adc))
* **api:** api update ([09f9cf2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/09f9cf2f7b5f1c8e0bd07f0ed5ddb407297ec3f4))
* **api:** api update ([0610a81](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0610a81f8eb12aaae097cd77ed680b00df5440aa))
* **api:** api update ([ed13650](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ed136501c6eba77a5b7db694d58b4ec12ea9ddbb))
* **api:** api update ([b142fe1](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b142fe1ef4625b1d485e17535f31b72f6c02cf43))
* **api:** api update ([35f76f2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/35f76f257199f85ad5a5a5454aebfc78c7e96575))
* **api:** api update ([08367db](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/08367db87085c70d0397fa2da02e55e2a75c1384))
* **api:** api update ([7c81d2e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7c81d2e3f04deae865b3f2f827e828631cc2f263))
* **api:** api update ([bfc261a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/bfc261a69bd3541d831f0a191dfaa099edb27140))
* **api:** api update ([dcb704d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/dcb704d21a498b6694e3fef8a70555087d179182))
* **api:** api update ([5967b31](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5967b3138f50892cb50e96f381266b8d040a337b))
* **api:** api update ([c58c454](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c58c4547de06e8e5c16eefc7a8f944cfaa036076))
* **api:** api update ([6f2eed2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6f2eed2e7ad417591e7492ed1e9b0e4392cae50f))
* **api:** api update ([9f52a89](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9f52a8917feb6a9d3e733e1db60c2df38db4668b))
* **api:** api update ([b495de9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b495de98cf5fe24b8d7100aa5a562510295a29e4))
* **api:** api update ([a0c3845](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a0c384522910f2a495feef82a7e4a250b13378f0))
* **api:** api update ([405adca](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/405adca908428ee7c5bfb06c9ffa53feec8d3d69))
* **api:** api update ([1dd126c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1dd126c6c8f0872938d34e1d423cdb2d22289b9e))
* **api:** api update ([6d49ede](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6d49edeb1f22cfeec3ce159f090256b3c8712aba))
* **api:** api update ([2970e62](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2970e6203375d958ae633bce6609566e29571de9))
* **api:** api update ([7afa118](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7afa118714e59580b19c20cbac6d03612f3b1ba3))
* **api:** api update ([fcd6d08](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fcd6d085f8f802c94f032a3e1a1d322c4e5162b4))
* **api:** api update ([5ac0b89](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5ac0b8940f0553a5d65e1638677d3e325f4b19c4))
* **api:** api update ([f98b15c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f98b15cff15cef0a77ecb9f611d8738de4479296))
* **api:** api update ([3736c72](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3736c720304ec421e73dba1d04e8b28a79e275ee))
* **api:** api update ([e0a69ba](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e0a69ba41c49ddbca11216803a63f0ff8f4bb98e))
* **api:** api update ([841acd4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/841acd4e8c1138e0a5989ec9ebb4353ee2ad1599))
* **api:** api update ([e13ab5d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e13ab5d6a8d827bd8670c973271ea8dca6dad078))
* **api:** api update ([686cb3c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/686cb3cebb140cb78cac6286cd38e9e8195cc166))
* **api:** api update ([b641afe](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b641afe20730f5a6286b19d6f473c1145c00bb1a))
* **api:** api update ([165e826](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/165e8268f0ec1d01187d8b623c3eed8dc4b05783))
* **api:** shared models ([357b1ed](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/357b1edb3bea5d6ea81d71d63457f14139823636))
* **mcp:** add initial server instructions ([8dae150](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8dae150fa63d30e51e35444877cbb0c954015167))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([0e84049](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0e8404901f2ba27770988898562d9d29c70049ff))
* **client:** avoid removing abort listener too early ([a216c09](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a216c090a4ce8f41e1ceff70dafd461dd18e65be))


### Chores

* **client:** do not parse responses with empty content-length ([6fa0f14](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6fa0f14101356a97cd531bb03bdeeae000639a2f))
* **client:** restructure abort controller binding ([f587a6c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f587a6c1a35a143051fa1c7f7a50a902537e08ea))
* **internal:** refactor flag parsing for MCP servers and add debug flag ([45f754e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/45f754ea3bc307bf80f4757355c3f938a0da622b))
* **internal:** support oauth authorization code flow for MCP servers ([65ea83e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/65ea83e977a855ed19c657916e20aff61ad16e9c))

## 0.22.0 (2026-02-01)

Full Changelog: [v0.21.0...v0.22.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.21.0...v0.22.0)

### Features

* **api:** api update ([d736d1a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d736d1a100a6c7b0d5b75b95258e655e2bea1f3e))
* **api:** api update ([76b89ad](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/76b89ada545f90d9afd2ae2355f11ca901456942))
* **api:** api update ([94dcc98](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/94dcc98aa2c30af5dbdceb058c32f3bf9da2e5fa))
* **api:** api update ([d55923c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d55923cb44112ec73625ce9158941210d51fead0))
* **api:** api update ([438907e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/438907e4fb9748e237a7d961ff5a208b8713e8e6))
* **api:** api update ([404d100](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/404d100e7749aa9780ba8cfbd651f86bac465596))
* **api:** api update ([fb0f4e7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fb0f4e7da93103f55e632d550a025879d27b3eac))
* **api:** api update ([7531fb9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7531fb98ec621d6bb9b981a034c8cc9e46e9f333))
* **api:** api update ([e43a0d7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e43a0d7a9a1933fae30830fbb45974afe749c1f5))
* **api:** api update ([954b98a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/954b98a6bdb14ea1a00dae8a32708d80e0697f76))
* **api:** api update ([97f02ee](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/97f02ee71b993d54e458a0685487c242225ca983))
* **api:** api update ([ee9e1b8](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ee9e1b832de943ca07c8e19eb14e2344688aadf7))
* **api:** api update ([44bd4bc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/44bd4bc9100a03b64d2f2209ad9dc04b6e3251b2))
* **api:** api update ([ddfc6a6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ddfc6a62376d40ddc59405401da076b0c4b3afd7))
* **api:** api update ([7771da9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7771da997fce64da050b2cccbf2ac3512283c5ad))
* **api:** api update ([c814c4b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c814c4bcb4fe69f1a7b9627c46c9477c264c96f7))
* **api:** api update ([cf7c710](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/cf7c71014660d1e00ae80cb409a823cb6aa28575))
* **api:** api update ([116ac7a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/116ac7a98aee20b0af2f13a422456ecde0197e6c))
* **api:** api update ([f568ad2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f568ad274895f18a3021bb50fd5d1075c707c38a))
* **api:** api update ([c539451](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c539451c3b6d107710548e03fb4496ab6d322e8b))
* **api:** api update ([572798b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/572798b567fbfef8ffbd692b094cb151504b544c))
* **api:** api update ([d7bdfe4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d7bdfe4f332f498c7bdd42e1dc1a71325ef37222))
* **api:** api update ([0242cf2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0242cf260adb150aee585277c45259a7dfce838a))
* **api:** api update ([41caadd](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/41caadde93e7f31d3c046852a7f936212b3b2882))

## 0.21.0 (2026-01-29)

Full Changelog: [v0.20.0...v0.21.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.20.0...v0.21.0)

### Features

* **api:** api update ([acb920f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/acb920f55213e094c0e81b11cdd226c1074a1a0d))
* **api:** api update ([356ec85](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/356ec85c395c6ab9aa41eb4a56bf011ef68a2890))
* **api:** api update ([e59c531](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e59c5312dc1680735d26ac6a4bcdaf15d779c05a))
* **api:** api update ([b87e8a4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b87e8a44f75965a89512ab814752a06323f7954f))
* **api:** api update ([6053754](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6053754045e17d78d10a30d2296a265e50e2322f))
* **api:** api update ([adcebe9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/adcebe988322f34685a55bfc3de120a1168d293c))
* **api:** api update ([5416b81](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5416b81780aa184c8f15bdd8da077555a2398c50))
* **api:** api update ([306c3c5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/306c3c59d7e9610e8b5a90874ef4a1c23e17dc0c))
* **api:** api update ([56e8569](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/56e8569daa4353581ef1aa8fb65825b7ac634436))
* **api:** api update ([4d775aa](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4d775aaf843ec5ac6e3805c6b2342e9d76648647))
* **api:** api update ([291b7cc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/291b7ccbb482684d1a50dd6764479a0aeaf77f86))
* **api:** api update ([a04dc3b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a04dc3b843add7bd02889efd25d189d32a1414a8))
* **api:** api update ([a2e353b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a2e353b471a0ee44e20c63348df083381ec24811))
* **api:** api update ([1131d63](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1131d638736201f9b9ff8646b9e698a42dc8331e))
* **api:** api update ([0c65ca7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0c65ca78da4d5c751cc330fe27d6d5fc5b4a2138))
* **api:** api update ([86b786b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/86b786bd96a382b73657a2467af058bdea8d43bc))
* **api:** api update ([9dae2d6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9dae2d6c9836bd61e28906de5f8d08addd129dc2))
* **api:** api update ([58a9612](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/58a961261e316c50da0773fde24df977f8d9910b))
* **api:** api update ([6422aba](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6422aba486ab5a395d59667c3b5042d06abef057))
* **api:** api update ([e555343](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e5553432089cccf436b28feee7e1217dda7900e7))
* **api:** api update ([f286863](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f286863caa49c92092eaa1aa53a74cfbe22b484b))
* **api:** api update ([18ad03c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/18ad03cfcae091a12499416ef59e70d893b9f2d5))


### Bug Fixes

* **docs:** fix mcp installation instructions for remote servers ([247426b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/247426b3aec618c2c311014462065345d008b960))
* **mcp:** allow falling back for required env variables ([96ec37f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/96ec37f66ffc013b26ed058fe6599df83bffcc18))


### Chores

* **internal:** codegen related update ([6549468](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6549468595d97b549a8f2960c86cba1e3cb47fe5))
* **internal:** upgrade wrangler version ([d54436d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d54436d6a3859c8f80aa29ba1cd0b0e2c450edc7))
* **mcp:** up tsconfig lib version to es2022 ([3116458](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3116458ea3679920eb88a18b2a683fa06bf7cdcb))

## 0.20.0 (2026-01-27)

Full Changelog: [v0.19.0...v0.20.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.19.0...v0.20.0)

### Features

* **api:** api update ([903fc7a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/903fc7acdfdb700e97310a63a91c22dd41ef9f82))
* **api:** api update ([365d5a4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/365d5a4c83dcb97202e1c13320b73daa17ae56da))
* **api:** api update ([9f63f19](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9f63f19bd6f68145d733a18474bf92e7503d44bf))
* **api:** api update ([35cc331](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/35cc3315e4c2e45ebb26aa19b1558cb0aa384afc))
* **api:** api update ([bc3d9ad](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/bc3d9add8d62a2c7bbace92870b92ec492b07d51))
* **api:** api update ([e8d2e87](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e8d2e878bdaea1ded289b7991ca9182763287e44))
* **api:** api update ([86b5cdf](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/86b5cdf7452e620dfe0682769cb43a2956f79f4b))
* **api:** api update ([f77a189](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f77a1894ebb80cfa4018b6a70dd94c61404f6054))
* **api:** api update ([6f0acee](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6f0aceebf69e04a61b485bbc0a147282fd0f69aa))
* **api:** api update ([a77f74d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a77f74d02fd1daa6b2a28bd32e61155db807dc69))
* **api:** api update ([e837d30](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e837d305622d9923de2f9377395ff0a1ac52126c))
* **api:** api update ([c3189d4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c3189d4251c5a7f2aaa6ce7093af1f9de9ee24f5))
* **api:** api update ([000ab5a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/000ab5a56addb48899ed6351d4f515db44c24ce4))
* **api:** api update ([1bd11ff](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1bd11ffccdd2d515ce9b0db23e7f5e3a2648e86c))
* **api:** api update ([e0fda3a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e0fda3a19738318656cc19d695596cbb6428532f))
* **api:** api update ([116ac42](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/116ac42494353ca364898db403b8c2295f677e32))
* **api:** api update ([ed766f6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ed766f61a32b7999629a0a36d09bc39d51053bc4))
* **api:** api update ([f1529ba](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f1529ba5b8edf8f9d7a086188eb18a8dab8563a1))
* **api:** api update ([4ac30d0](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4ac30d0d4e7c749edce453fd1370452a4f8d90e9))
* **api:** api update ([393d910](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/393d91029d310194c169f9476d76855797c48ce5))
* **api:** api update ([136ca83](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/136ca8321b254bcab263f94b9300af4822789376))
* **api:** api update ([686743b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/686743ba0478e55c97328bef95533a55e3b25908))
* **api:** api update ([f108306](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f108306362d66b34b5614ae33485cb87176b71b4))
* **api:** api update ([eebc881](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/eebc881a93032911c6ce77c5e1c5cc73644a6ed6))
* **api:** api update ([7c08064](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7c0806403161ec150b06e2ec75a215f8516395d6))
* **api:** api update ([d43cfd3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d43cfd38a42563daa5b2ad4e724d20579279e3db))
* **api:** api update ([111d2dc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/111d2dcad74ebb949067d5f19a60caa30deaa02b))
* **api:** api update ([6cae725](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6cae7256b26f4c37d3e399ed4bd497f79181bbe9))
* **api:** api update ([3f2a4ea](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3f2a4eae0133f70fc5d71f2614ecc30e56e10991))
* **api:** api update ([2d63f6c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2d63f6c4aa3890779f9abf7ae4548362ae791915))
* **api:** api update ([020a015](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/020a015ec48f4548ffce5507f30bc675ed38162f))
* **api:** api update ([3795adf](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3795adfd76a897c6c4d3ac26053291b274deab23))
* **api:** api update ([86788fe](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/86788fe6ec96270d7f201eab271e7005e781c20f))
* **api:** api update ([8eb3369](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8eb336954294db03c03992d3d89343e1a37d70d4))
* **api:** api update ([a06499c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a06499c4fb7afda4a4b6595aab749bd21c4aaf0e))
* **api:** api update ([fffc321](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fffc321a67e5a4df2ff9881f7a922e1311be43e1))
* **api:** api update ([457eee7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/457eee7c1740d0c93194f86bf99def32fc8dec1b))
* **api:** api update ([3fc5235](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3fc52357b0335c640fab8d82be21df57eaeb6175))
* **api:** api update ([50fe0a6](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/50fe0a6610902d2c17ece0f6cd23a0fb140e9610))
* **api:** api update ([be2a49e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/be2a49e9e8472588f34d97b1bcf9bcf196f3c5ef))
* **api:** api update ([ffc49a9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ffc49a95ec75cb113bfe63bc44c5b357965ae4d4))
* **api:** api update ([d6a4ff5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d6a4ff5923109b77f8826b48627b650b40b4ff46))
* **api:** api update ([4b14a48](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4b14a488da72699417d21c02c156112c704d45db))
* **api:** api update ([bd48d02](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/bd48d02f99302f870d873f830dc44871fa019565))
* **api:** api update ([fd7455c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fd7455c128e5a9ca4236dbbbc82ec707dbb1c850))
* **api:** api update ([d0ff76f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d0ff76fd5b93e19b37c7ffc3bb8c6dce57cae01e))
* **api:** api update ([12a7a5f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/12a7a5f1130a46683f1ae1c183226bded575d4d0))
* **api:** api update ([c2b5688](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c2b5688da1d2de238ddac3e57d7493cad2036c78))
* **api:** api update ([2c40c3a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2c40c3af3206d7f74f008f4264d4507dc7e9edf6))
* **api:** api update ([67e933a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/67e933ab2c583a0750b002ee1802f3bbdd2c9b9a))
* **api:** api update ([541f713](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/541f713a01001935b05ad47d6a50528aaceacb31))
* **api:** api update ([bade88d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/bade88d35c026405408ef3267c539a76f210634c))
* **api:** api update ([b4cb030](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b4cb030996e7d10045e1c1f696417cdae48d33fe))
* **api:** api update ([498afe1](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/498afe1527a4544bd14b8954558bc8656fe3b642))
* **api:** api update ([ff16e11](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ff16e1140491bc934fabbcfe96f3f72c500e7793))
* **api:** api update ([65f056f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/65f056fc4120bf30e3050bc041a883db451735f9))
* **api:** api update ([630116a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/630116a3018ad1eccdb5cb7b23382329334189b1))
* **api:** api update ([8bb93f7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8bb93f767a687afb781f19419f1ab8c01fdfe2e7))
* **api:** api update ([1e37220](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1e37220db9eeb4d0dfd6b8cfc4bbb88730832d9c))
* **api:** api update ([2783771](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2783771ada34a9d305e03b8fa2d2c6c823dde4f6))
* **api:** api update ([335789d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/335789dbbcc35969ffa0acbec483d88c74bfc75f))
* **api:** api update ([117f731](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/117f7311582d223ef7575e286a7abd1318eb8f0b))
* **api:** api update ([678f357](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/678f3576b4b17e531ba28b54a2016dad12fa54ca))
* **api:** api update ([4414e5e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4414e5e39f3925ce3fd5fb6985825e9677feb490))
* **api:** api update ([cc9bd2a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/cc9bd2a8d49f961ff8b3e72e4386d123563283da))
* **api:** api update ([79c7ac2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/79c7ac2f0d733fa16101f0be68d12debf5542602))
* **api:** api update ([3a1ea1b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3a1ea1b39d941b5b37abb620e3baf2a2f5719b86))
* **api:** api update ([7b3a0c2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7b3a0c2e5bba0a475ba358ba65cf46bba0a57f12))
* **api:** api update ([4d78f0c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4d78f0c0562d37e92826a7d9921379bf5c7f2eec))
* **api:** api update ([2c23f1f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2c23f1ffcb657dc3a4dec42db970e9f534609814))
* **api:** api update ([60cbdd2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/60cbdd2b52cb4805f32d7abf29d722ef977cd3e2))
* **api:** api update ([ad2a221](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ad2a221bf8f1b67ff27f885fdd687f244ee06f41))
* **api:** api update ([1e8667a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1e8667af6404674a519aefcb4eb1d7f93ec334cb))
* **api:** api update ([18332c9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/18332c9c658bfdea0af0546da487e504e1db0fc9))
* **api:** api update ([5313903](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5313903d88145c64a9c4433df903d1dd38dded8f))
* **api:** api update ([a6d8ff0](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a6d8ff0e60cf4df9f869f53fd9c4d321238ccaf4))
* **api:** api update ([8f6e092](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8f6e092930c9b1f95af1766d73705e29a8d46535))
* **api:** api update ([42d9859](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/42d98595975d4542a963734b35a7bc5f5f456a1a))
* **api:** api update ([4810139](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/48101397935166149300a0e4ad2d9cf590ae17b6))
* **api:** api update ([e76051c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e76051c31e576d0292196f6eae4e0566a1ebfc5c))
* **api:** api update ([891815c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/891815c3adcea3a2abb7fd7c70e392ae17ff5f75))
* **api:** api update ([5a43aa1](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5a43aa1337ee597c0c7e6f0243f40d14b1820778))
* **api:** api update ([8586b11](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8586b111cbcdfd5414d14a1fe329d4fdcb717e58))
* **api:** api update ([7313dfc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7313dfc23a3f5a8740e22a239cc23d4eb5aafadf))


### Chores

* **ci:** upgrade `actions/github-script` ([1501bbd](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1501bbde0a5879ca3e3975e0959f50813c32cc52))
* **internal:** update lock file ([5d2535b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/5d2535b708086e66bdd89d00eca077b2b1ba2175))

## 0.19.0 (2026-01-19)

Full Changelog: [v0.18.1...v0.19.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.18.1...v0.19.0)

### Features

* **api:** api update ([10771f9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/10771f9b426dd63eac7d82c28fbdfb6737fb10f5))
* **api:** revert to `yarn` package manager ([2f94782](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2f94782493b0b899277dc0b97541cd157fbe7bc0))
* **typescript:** bump edition to `typescript.2025-10-10` ([77c6111](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/77c61116aae25e946f56ca23e1e697dcc9c2a725))

## 0.18.1 (2026-01-17)

Full Changelog: [v0.18.0...v0.18.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.18.0...v0.18.1)

### Chores

* **internal:** update `actions/checkout` version ([6ee962e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6ee962e5c267ea73db1a96b7420d182bdbee6b9b))

## 0.18.0 (2026-01-16)

Full Changelog: [v0.17.0...v0.18.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.17.0...v0.18.0)

### Features

* **api:** api update ([f08e2a5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f08e2a594bc0315d3e386a4ee876b833eed3c108))
* **api:** api update ([46cfb17](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/46cfb176d71f0c8fe37957fd67d4248a06bced13))
* **api:** api update ([e440790](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e440790b75b2fea99bfb1e7ed8162797e7d58f5f))
* **api:** api update ([100e517](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/100e5178308967450212351bf7ecc442cee3742b))
* **api:** api update ([cd397e5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/cd397e52b84b6d7a972e163689058fda4f07d614))
* **api:** manual updates ([f708800](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f7088005447ac3bf91d1cbb7bd39bfb270f47c40))
* **api:** manual updates ([7697028](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/76970286334b7a2249fe7bc8a0bb50ee1d949ce5))
* **api:** moved to org ([50ee5d0](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/50ee5d02dd83f70f538ce8c9bbcc42dbbd161841))
* **npm:** oidc auth method ([616c5bb](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/616c5bb21d32e4ff4c601c5b89dd548619508b65))


### Bug Fixes

* **mcp:** correct code tool api output types ([2c8f767](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2c8f7673082bfc3f90bc4bb9539379937220cec9))


### Chores

* break long lines in snippets into multiline ([e26726d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e26726d5935ff4534ebe27fa3000116ac12fd2e2))
* **internal:** bump MCP dependencies ([7908553](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7908553f1ba16a7937f7609f044ed069aa7c2885))
* **internal:** codegen related update ([b6e8c09](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b6e8c09ad12956e2ab6744721cebd29fed0e3b43))
* **internal:** codegen related update ([6c4d0e7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6c4d0e7cc4413f962c432be4a2ec38d28e08c497))
* **internal:** codegen related update ([a2354f1](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a2354f19d1d114d11795945ed5dc7ed11579919b))
* **internal:** codegen related update ([b883a5f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b883a5f0363cc7739c1052f733debd36567a1b9f))
* **internal:** upgrade babel, qs, js-yaml ([2cb0991](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2cb0991c27bbbcceaa4e8c1da604c1149cdb984a))
* **internal:** version bump ([d55cbbe](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d55cbbe86e0c074f2df3d4cb1238b064a51f71f2))
* **mcp:** add intent param to execute tool ([81c3234](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/81c3234bf235a03b7a092380c93bf21bfbb4acbe))
* **mcp:** pass intent param to execute handler ([69caa27](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/69caa2781a20a370193f88cca70b4ab8303c69b0))
* **mcp:** upgrade dependencies ([0e2adb3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0e2adb341cdb43c441a9992989831032647c6b43))
* update SDK settings ([6317697](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6317697eccfe15452ef639853b6a959428735927))
* update SDK settings ([f072237](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f072237bfc3b085f2a3cdf685f23de26dcf53830))
* update SDK settings ([a7c01a7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a7c01a77bcf078329527d0eabaa4bdd31767337c))
* update SDK settings ([31c4ac8](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/31c4ac814dbb685e9d07f0bf03f4e9b91147f17d))


### Documentation

* prominently feature MCP server setup in root SDK readmes ([0830fb7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0830fb722b49b55508bdf2f65121d325d00abec8))

## 0.17.0 (2026-01-12)

Full Changelog: [v0.16.1...v0.17.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.16.1...v0.17.0)

### Features

* **api:** api update ([6ed0cdc](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6ed0cdcdec29a57ef96511282c9f0f28cb2de114))
* **api:** api update ([6ee6d57](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6ee6d573dba71bade5d664c9a93e13ef17bd7058))
* **api:** api update ([0bfb928](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0bfb928b4b3c999dbab4a136867d8ed831a0aeb0))
* **api:** manual updates ([1e0a39f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1e0a39f23a98819b67821fcd0428bb85b93a19db))
* **api:** manual updates ([b016e80](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b016e809930171fcc3cf5f0851e9d712335d58a6))


### Bug Fixes

* **mcp:** correct code tool api output types ([a6e6349](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a6e6349d078fc01b5885d1ae2bd5e2374fc2ac47))
* **mcp:** fix env parsing ([4fcc364](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4fcc3645e53f296705789c7cef1885e24f01d0a3))
* **mcp:** fix options parsing ([2536a98](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/2536a980d8b31757f2ab24e28d29a8f42f067895))
* **mcp:** update cloudflare worker host page ([fd10493](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fd10493a921a7bc90ee50c30525b0a9a5ef8be48))
* **mcp:** update code tool prompt ([da2c596](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/da2c596c7450f595085f72020f888ffbf1f7d62c))


### Chores

* break long lines in snippets into multiline ([c25159f](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c25159fc8939c05bbedc0a400b117f47b1806432))
* **internal:** codegen related update ([a2c983a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a2c983a7f68d0f18ca7023dd1a956195732056cc))
* **internal:** codegen related update ([f5a2e89](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f5a2e8922a84c7c6b005c54afc8abedf23a79571))
* **internal:** version bump ([4edb85a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4edb85af0112bc7f0aecbeea6c91c4a440f7ce32))


### Documentation

* prominently feature MCP server setup in root SDK readmes ([cac63db](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/cac63db8166188c66a230bbcadbfd305ce79a48c))

## 0.16.1 (2026-01-06)

Full Changelog: [v0.16.0...v0.16.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.16.0...v0.16.1)

### Chores

* **internal:** codegen related update ([e21a17d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e21a17d44b09f665724e6bef33c6cf78e299631c))

## 0.16.0 (2025-12-30)

Full Changelog: [v0.15.0...v0.16.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.15.0...v0.16.0)

### ⚠ BREAKING CHANGES

* **mcp:** remove deprecated tool schemes
* **mcp:** **Migration:** To migrate, simply modify the command used to invoke the MCP server. Currently, the only supported tool scheme is code mode. Now, starting the server with just `node /path/to/mcp/server` or `npx package-name` will invoke code tools: changing your command to one of these is likely all you will need to do.

### Features

* **api:** api update ([4b3b4fa](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4b3b4fa635f7d79d9d665fd4bc00b109c037b64c))
* **api:** api update ([6c915ac](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6c915ac16deff73c821983a17d47d1d041d987f9))
* **api:** api update ([3c7ad05](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3c7ad05dddf070342f7ef093449e11264b6e956a))


### Bug Fixes

* **mcp:** pass base url to code tool ([60bcac4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/60bcac41e34ddfc067626d247923946861720fb4))


### Chores

* **mcp:** remove deprecated tool schemes ([b01aec0](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b01aec0a1d19a94cffbac0f616ae649d90e83fe4))

## 0.15.0 (2025-12-12)

Full Changelog: [v0.14.0...v0.15.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.14.0...v0.15.0)

### Features

* **api:** api update ([79981ef](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/79981ef09c36079c01aa0b35f954e1bcfd60213b))
* **api:** api update ([7181767](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7181767087a7c6063ce316f4deacd7858708ab07))
* **mcp:** add typescript check to code execution tool ([1d457f2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/1d457f2a585670e6aa630831714ca848bb8aed55))
* **mcp:** handle code mode calls in the Stainless API ([86f0d1a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/86f0d1ab96a805e5a4abc61ee20c72335fa3299a))


### Bug Fixes

* **mcp:** add client instantiation options to code tool ([fbf7900](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fbf7900f4802cb806e21fe5f25262061caa58045))
* **mcp:** correct code tool API endpoint ([f87e3a3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f87e3a3434897b09ae0791f1ddb5fceb5d788226))
* **mcp:** return correct lines on typescript errors ([f1035b0](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f1035b056d52612cff6805cb15d7ce4ad01763d3))


### Chores

* **internal:** codegen related update ([b0c512e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b0c512ee3b0d1889abb373466c4e18c4449eff14))
* **internal:** codegen related update ([4598ec2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4598ec2b4730c701d82c46920078aeb8a93e0112))
* **mcp:** update lockfile ([afa4605](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/afa46050a14cd57cb1e9c5ebe2f8c3b1002de03a))
* use latest @modelcontextprotocol/sdk ([eab5239](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/eab523975ce5f489e5d26ceb12ba7f130d7a0fdd))

## 0.14.0 (2025-12-03)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.13.0...v0.14.0)

### Features

* **api:** api update ([9fc8fb3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9fc8fb354d4bd740fe7182a3d93f7445cdce3c11))
* **api:** api update ([a20bc1d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a20bc1d2721be6ab61219fcf070059a1e4df856e))
* **mcp:** add detail field to docs search tool ([f20d415](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f20d4151e288b6f63c88e0edeecd6ba063b2ac8a))
* **mcp:** return logs on code tool errors ([d841366](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d841366d2a3dd4d67dc7c6e4311e45437dca4527))


### Bug Fixes

* **mcp:** return tool execution error on api error ([f2db6d7](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f2db6d79573b6b5f5cd52be3678b4a01d6020616))


### Chores

* **client:** fix logger property type ([3f023d9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3f023d97d004f1d40d9b5c5215aced861614f080))
* **internal:** upgrade eslint ([10ee79c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/10ee79c3a80e86c03a70ebc53a99eabc58bdc50c))

## 0.13.0 (2025-11-25)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.12.0...v0.13.0)

### Features

* **api:** api update ([96047c4](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/96047c40195519ee72d20eafc927c86acd7823a4))
* **api:** api update ([ff59fe2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ff59fe2adeebfbfbcfeaa4ae6cbed3315ced45d9))

## 0.12.0 (2025-11-21)

Full Changelog: [v0.11.0...v0.12.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.11.0...v0.12.0)

### Features

* **api:** added `get /v1/org/assets` ([70015a9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/70015a9d859c91e9251f5d4a14272487668401f8))

## 0.11.0 (2025-11-20)

Full Changelog: [v0.10.1...v0.11.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.10.1...v0.11.0)

### Features

* **api:** add assets endpoint ([74c3793](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/74c3793fe4671126c8e186f95c7b6a0ebaeb581c))

## 0.10.1 (2025-11-13)

Full Changelog: [v0.10.0...v0.10.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.10.0...v0.10.1)

### Bug Fixes

* **mcp:** return tool execution error on jq failure ([cd43107](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/cd43107a6c6e244027aa962d4cf1d52708f70166))


### Chores

* **mcp:** upgrade jq-web ([ffe7988](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ffe798843483106810f3d4b3d383f96023355307))

## 0.10.0 (2025-11-11)

Full Changelog: [v0.9.0...v0.10.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.9.0...v0.10.0)

### Features

* **api:** api update ([97cbfbf](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/97cbfbf69be9a343c145c9c9509c8469797bb044))
* **mcp:** allow to authenticate using `x-api-key` header ([146b1a1](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/146b1a145ca4eb0651aa58e0ce5491af8ded8f0a))
* **mcp:** enable optional code execution tool on http mcp servers ([74b6fc2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/74b6fc2f2825ba07de6d8dd38810353361d7447c))


### Bug Fixes

* **mcpb:** pin @anthropic-ai/mcpb version ([7b1c7ea](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7b1c7ea65e6847fce9d95babb9fbf9da33e90bef))


### Chores

* **internal:** codegen related update ([fdc5da9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fdc5da9778e550583872dec50c71f0559db92ed0))
* **internal:** codegen related update ([8b49431](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8b494310abc2f5afbcccecc7ddc0361f1b8f434f))
* **internal:** grammar fix (it's -&gt; its) ([8b95a05](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8b95a05c0ff0e37355cb1bbb1ad11bcdcc476ce2))
* mcp code tool explicit error message when missing a run function ([ebd6209](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ebd6209d5defbcfcb58c16dda5d40b8930e2acd4))
* **mcp:** add friendlier MCP code tool errors on incorrect method invocations ([619daf5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/619daf59ee3664d7d34c758067298b7a67a3eb72))
* **mcp:** add line numbers to code tool errors ([8569fdb](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8569fdbc57768050be8bce779c7e7a4da56737b6))
* **mcp:** clarify http auth error ([090a243](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/090a2437beb28e704dc7967a45ae3997e75b380b))
* use structured error when code execution tool errors ([f1e204c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f1e204cb21e7f218beee7da6304c70c4106633b8))


### Documentation

* **mcp:** add a README button for one-click add to Cursor ([fdc3a6e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/fdc3a6eb5e90003942803f5f0e95ae50c07498af))
* **mcp:** add a README link to add server to VS Code or Claude Code ([ad2422a](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/ad2422a02daf1422246cc77cc7e74a1e8936226c))

## 0.9.0 (2025-10-28)

Full Changelog: [v0.8.0...v0.9.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.8.0...v0.9.0)

### Features

* **api:** api update ([af0e77d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/af0e77d048ca074ae375b8d5fc97c906a81892f0))

## 0.8.0 (2025-10-27)

Full Changelog: [v0.7.1...v0.8.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.7.1...v0.8.0)

### Features

* **api:** api update ([b45f157](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/b45f157ab5d172ff6d7e07cda3859c6c9c9c959a))

## 0.7.1 (2025-10-22)

Full Changelog: [v0.7.0...v0.7.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.7.0...v0.7.1)

## 0.7.0 (2025-10-21)

Full Changelog: [v0.6.0...v0.7.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.6.0...v0.7.0)

### Features

* **api:** manual updates ([d5fd770](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/d5fd7701cfe0bbbdeccccae525ed7760b3fdea30))

## 0.6.0 (2025-10-20)

Full Changelog: [v0.5.0...v0.6.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.5.0...v0.6.0)

### Features

* **api:** api update ([7e816d9](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7e816d91aea5aef9c9e4c546f0d449fe336a5a96))

## 0.5.0 (2025-10-17)

Full Changelog: [v0.4.0...v0.5.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.4.0...v0.5.0)

### Features

* **api:** api update ([4bcdeff](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/4bcdeffd59f491b82be23c9cfa87843ab1bbbf03))

## 0.4.0 (2025-10-15)

Full Changelog: [v0.3.0...v0.4.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.3.0...v0.4.0)

### Features

* **api:** api update ([7c7184e](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7c7184e3e1a2fd0272f8875d31c79fe37de845ac))

## 0.3.0 (2025-10-15)

Full Changelog: [v0.2.1...v0.3.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.2.1...v0.3.0)

### Features

* **api:** api update ([3cf5341](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/3cf5341580595bd4ab0b59b0303bd3e85f360c99))
* **api:** api update ([316f71d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/316f71dbafb308b285845e2a89eb1dfed5f2c032))

## 0.2.1 (2025-10-09)

Full Changelog: [v0.2.0...v0.2.1](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.2.0...v0.2.1)

### Chores

* extract some types in mcp docs ([a017378](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a0173783583425507ff019a103696d6869f95ad9))

## 0.2.0 (2025-10-08)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.1.0...v0.2.0)

### ⚠ BREAKING CHANGES

* **api:** move Pagination to shared models
* **api:** rename reports models

### Features

* **api:** api update ([7aa950b](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/7aa950bd5779f612fe2e4551eb6381532141215d))
* **api:** manual updates ([9a16334](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9a1633479f1529dcd4e33c9384822c26ba7488e6))
* **api:** move Pagination to shared models ([756ce08](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/756ce08a9b68514c3e5a319ee2417c2efc237f82))
* **api:** rename reports models ([c4b33e3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c4b33e38329f85fec2cab5a2d701919c4020b76e))


### Chores

* **internal:** use npm pack for build uploads ([6c76770](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6c76770679922b4ed20d2e532267616c96bd8948))
* **jsdoc:** fix [@link](https://github.com/link) annotations to refer only to parts of the package‘s public interface ([0d0d946](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/0d0d946ef14ce8414453f92c6b70fa569c5e46e6))

## 0.1.0 (2025-10-03)

Full Changelog: [v0.0.1...v0.1.0](https://github.com/cooper-square-technologies/profound-typescript-sdk/compare/v0.0.1...v0.1.0)

### Features

* **api:** api update ([65510ae](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/65510ae27c8832081c926518cbca51428ab5b70a))
* **api:** api update ([9dc8832](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/9dc88327081fad7b41a6148e196957b0202060b7))
* **api:** api update ([c7fbc15](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c7fbc150cb66f862849dd4c6aff2b59c83bc885e))
* **api:** api update ([a3a5373](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a3a5373f4fd5327da666804150c836196d44d080))
* **api:** manual updates ([15be9ef](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/15be9ef5c0f7758d48da9b7236d524ac4c78ce13))
* **api:** manual updates ([8e1849d](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8e1849df8f0b6e24056c1bcd061d477b5fc8c595))
* **api:** manual updates ([141cd06](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/141cd060bb68fc6f12760059d231f99da36093f8))
* **api:** manual updates ([bf55caf](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/bf55caff1b9fa310cbd240870cc95f051260a709))
* **api:** manual updates ([cfbe54c](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/cfbe54c7bbf6271d3661324cf96ff0a17f4fb732))
* **api:** manual updates ([e353c72](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/e353c7245beadf1473260c7678c9f0b8485591e2))
* **api:** manual updates ([f2141b5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f2141b5a06ee9d0a33e38cfa7035b3d8153e0db4))
* **api:** manual updates ([11e4685](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/11e4685fe354397d0eab8b60ec2b50af5d8f8ee1))
* **api:** manual updates ([6cb0cde](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/6cb0cdeed4a7beaa5bd233e61839edc5a1f13449))
* **api:** manual updates ([a802436](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/a802436ae81eb109dd9e5d0b74ce9fa53c27a894))


### Performance Improvements

* faster formatting ([c528064](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/c528064aacf1951ae5a90ddee3d7bed2557c4db4))


### Chores

* configure new SDK language ([78f4f04](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/78f4f0408e51048a9c126457a56908fcfc50587b))
* configure new SDK language ([983f6ef](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/983f6ef42991337cf67eb1dba373f4960b05404a))
* internal changes ([8ce1822](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8ce18229c2efd8499ab92117ccc4bd7b09bddfb5))
* **internal:** codegen related update ([7154164](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/71541640a118e7e24a3ea97de661bca29c901a15))
* **internal:** fix incremental formatting in some cases ([10293c5](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/10293c55e6139d7bd4bb98d8534dcaff5977d5df))
* **internal:** ignore .eslintcache ([8705db3](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/8705db3f22737dd62421482996b0b22d5aea8582))
* **internal:** remove .eslintcache ([370c042](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/370c042e5664c8280c6e2a0de00f5e865972ad19))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([28d1856](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/28d1856ee3580e330a0df4c4a59963116a6c117d))
* update SDK settings ([f128f63](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/f128f63c29ebcff05220a47d504ce88cb2b2566a))
* update SDK settings ([13b3ab2](https://github.com/cooper-square-technologies/profound-typescript-sdk/commit/13b3ab2d3feb72521373104d4503d76ddb21b1f2))
