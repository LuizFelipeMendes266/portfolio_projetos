/**
 * PROJETOS / PROJECTS
 * ------------------------------------------------------------------
 * Cada objeto do array `projects` gera um card na seção de projetos e um
 * estudo de caso completo (modal com link próprio: #/projeto/<slug>).
 *
 * Para adicionar um projeto, copie o modelo comentado no fim deste arquivo.
 *
 * Campos principais
 *   slug          identificador único, usado na URL (sem espaços)
 *   featured      true = aparece primeiro
 *   categories    ids de `categories` (abaixo). Um projeto pode ter várias.
 *   cover         visual do card. Pode ser:
 *                   { type: 'image', src, alt }
 *                   ou qualquer visual de assets/js/components/visuals.js
 *                   (bars, pipeline, scatter, scale, placeholder)
 *   summary       problema resolvido, em 1 ou 2 frases
 *   stack         tecnologias (chips)
 *   techniques    técnicas e metodologias (chips)
 *   highlights    resultados/impacto em destaque (até 3). value + label
 *   repo          link do GitHub
 *   demo          link de demonstração (opcional, null se não houver)
 *   caseStudy     seções do estudo de caso. Cada seção aceita:
 *                   text: parágrafo bilíngue
 *                   list: lista de itens bilíngues
 *                   visuals: lista de visuais (ver visuals.js)
 *                   images: [{ src, alt, caption }]
 *                 Seções com valor null não são exibidas.
 *
 * Regra de ouro: só registre fatos, números e resultados reais.
 */

// Categorias usadas pelos filtros. A ordem aqui é a ordem dos botões.
// Categorias sem nenhum projeto ficam ocultas automaticamente.
export const categories = [
  { id: 'ml', label: { pt: 'Machine Learning', en: 'Machine Learning' } },
  { id: 'ai', label: { pt: 'Inteligência Artificial', en: 'Artificial Intelligence' } },
  { id: 'de', label: { pt: 'Engenharia de Dados', en: 'Data Engineering' } },
  { id: 'da', label: { pt: 'Data Analytics', en: 'Data Analytics' } },
  { id: 'dl', label: { pt: 'Deep Learning', en: 'Deep Learning' } },
];

export const projects = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'rossmann-sales-forecast',
    featured: true,
    year: null, // ex.: 2022
    title: { pt: 'Previsão de Vendas Rossmann', en: 'Rossmann Sales Forecast' },
    categories: ['ml'],
    cover: {
      type: 'bars',
      title: { pt: 'RMSE por modelo', en: 'RMSE by model' },
      lowerIsBetter: true,
      items: [
        { label: 'Average', value: 1835.14 },
        { label: 'Linear', value: 2671.05 },
        { label: 'Lasso', value: 2744.45 },
        { label: 'RF', value: 1011.19 },
        { label: 'XGB tuned', value: 957.77, highlight: true },
      ],
    },
    summary: {
      pt: 'Previsão das vendas diárias das lojas da rede Rossmann, com modelo em produção acessível por uma API e por um bot no Telegram.',
      en: 'Daily sales forecast for Rossmann stores, with the model served in production through an API and a Telegram bot.',
    },
    stack: ['Python', 'Pandas', 'Scikit-Learn', 'XGBoost', 'Boruta', 'Flask', 'Heroku', 'Telegram API'],
    techniques: [
      { pt: 'Regressão', en: 'Regression' },
      { pt: 'Feature engineering orientada a hipóteses', en: 'Hypothesis-driven feature engineering' },
      { pt: 'Validação cruzada temporal', en: 'Time-series cross-validation' },
      { pt: 'Random search', en: 'Random search' },
    ],
    highlights: [
      { value: '9.75%', label: { pt: 'MAPE do modelo final', en: 'final model MAPE' } },
      { value: '−51%', label: { pt: 'MAE vs. baseline de média', en: 'MAE vs. average baseline' } },
      { value: '1M+', label: { pt: 'registros de vendas', en: 'sales records' } },
    ],
    repo: 'https://github.com/LuizFelipeMendes266/Rossmann-predicition-Telegram',
    demo: null,
    caseStudy: {
      overview: {
        text: {
          pt: 'Projeto de ponta a ponta para prever as vendas das lojas Rossmann a partir do histórico de vendas, promoções, concorrência, feriados e sazonalidade. O trabalho segue um ciclo de 10 etapas, da descrição dos dados ao deploy, e termina com um bot no Telegram que devolve a previsão de vendas de uma loja a partir do seu número.',
          en: 'End-to-end project to forecast Rossmann store sales from sales history, promotions, competition, holidays and seasonality. The work follows a 10-step cycle, from data description to deployment, and ends with a Telegram bot that returns the sales forecast for a store given its number.',
        },
      },
      problem: {
        text: {
          pt: 'Prever as vendas de cada loja com um erro conhecido e traduzido para a linguagem do negócio, permitindo enxergar o melhor e o pior cenário por loja, e disponibilizar essas previsões de forma simples para quem toma decisões.',
          en: 'Forecast sales for each store with a known error translated into business terms, showing the best and worst case per store, and make these forecasts easy to access for decision makers.',
        },
      },
      dataset: {
        text: {
          pt: 'Dados públicos de vendas da Rossmann: histórico diário por loja combinado com o cadastro das lojas (sortimento, distância e tempo de concorrência, promoções contínuas, feriados estaduais e escolares).',
          en: 'Public Rossmann sales data: daily history per store merged with store metadata (assortment, competition distance and age, continuous promotions, state and school holidays).',
        },
        list: [
          { pt: '1.017.209 linhas e 18 colunas após a junção', en: '1,017,209 rows and 18 columns after the merge' },
          { pt: 'Variável resposta: vendas diárias por loja', en: 'Target: daily sales per store' },
        ],
      },
      methodology: {
        list: [
          { pt: 'Descrição dos dados, tratamento de nulos e estatística descritiva', en: 'Data description, missing value handling and descriptive statistics' },
          { pt: 'Mapa mental de hipóteses e feature engineering', en: 'Hypothesis mind map and feature engineering' },
          { pt: 'EDA univariada, bivariada e multivariada para validar hipóteses de negócio', en: 'Univariate, bivariate and multivariate EDA to validate business hypotheses' },
          { pt: 'Preparação: rescaling, encoding, log na variável resposta e transformação cíclica de variáveis temporais', en: 'Preparation: rescaling, encoding, log target and cyclical encoding of time features' },
          { pt: 'Seleção de variáveis com Boruta', en: 'Feature selection with Boruta' },
          { pt: 'Comparação de modelos com validação cruzada em série temporal (5 folds)', en: 'Model comparison with 5-fold time-series cross-validation' },
          { pt: 'Ajuste de hiperparâmetros por random search', en: 'Hyperparameter tuning with random search' },
          { pt: 'Tradução do erro para o negócio: melhor e pior cenário por loja', en: 'Translating the error into business terms: best and worst case per store' },
        ],
        images: [
          {
            src: 'assets/img/projects/rossmann-hypothesis-map.webp',
            alt: { pt: 'Mapa mental de hipóteses de vendas', en: 'Sales hypothesis mind map' },
            caption: { pt: 'Mapa mental usado para derivar hipóteses e features.', en: 'Mind map used to derive hypotheses and features.' },
          },
        ],
      },
      implementation: {
        text: {
          pt: 'O pré-processamento foi encapsulado em uma classe Rossmann, reutilizada por uma API Flask hospedada no Heroku. O bot do Telegram recebe o número da loja, busca os dados, chama a API e responde com a previsão de vendas.',
          en: 'Preprocessing was packaged into a Rossmann class reused by a Flask API hosted on Heroku. The Telegram bot receives a store number, loads its data, calls the API and replies with the sales forecast.',
        },
        visuals: [
          {
            type: 'pipeline',
            steps: [
              { label: 'Telegram', sub: { pt: 'usuário envia nº da loja', en: 'user sends store id' } },
              { label: 'Bot (Flask)', sub: { pt: 'carrega dados da loja', en: 'loads store data' } },
              { label: 'API /predict', sub: { pt: 'classe Rossmann', en: 'Rossmann class' } },
              { label: 'XGBoost', sub: { pt: 'modelo treinado', en: 'trained model' } },
              { label: { pt: 'Resposta', en: 'Reply' }, sub: { pt: 'previsão de vendas', en: 'sales forecast' } },
            ],
          },
        ],
      },
      results: {
        text: {
          pt: 'O XGBoost ajustado foi escolhido como modelo final, com MAE de 664,97, MAPE de 9,75% e RMSE de 957,77 no conjunto de teste, frente a MAPE de 45,5% do modelo de média usado como baseline.',
          en: 'The tuned XGBoost was chosen as the final model, with MAE 664.97, MAPE 9.75% and RMSE 957.77 on the test set, against 45.5% MAPE for the average-model baseline.',
        },
        visuals: [
          {
            type: 'bars',
            title: { pt: 'RMSE no conjunto de teste (menor é melhor)', en: 'Test-set RMSE (lower is better)' },
            lowerIsBetter: true,
            items: [
              { label: 'Average (baseline)', value: 1835.14 },
              { label: 'Linear Regression', value: 2671.05 },
              { label: 'Lasso', value: 2744.45 },
              { label: 'Random Forest', value: 1011.19 },
              { label: 'XGBoost', value: 1250.95 },
              { label: 'XGBoost tuned', value: 957.77, highlight: true },
            ],
          },
          {
            type: 'table',
            title: { pt: 'Validação cruzada em série temporal (5 folds)', en: 'Time-series cross-validation (5 folds)' },
            columns: ['Model', 'MAE CV', 'MAPE CV', 'RMSE CV'],
            rows: [
              ['Linear Regression', '2081.73 ± 295.63', '0.30 ± 0.02', '2952.52 ± 468.37'],
              ['Lasso', '2116.38 ± 341.50', '0.29 ± 0.01', '3057.75 ± 504.26'],
              ['Random Forest', '837.68 ± 219.10', '0.12 ± 0.02', '1256.08 ± 320.36'],
              ['XGBoost', '1030.28 ± 167.19', '0.14 ± 0.02', '1478.26 ± 229.79'],
            ],
          },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'bike-sharing-mlops',
    featured: true,
    year: null,
    title: { pt: 'Demanda de Bikes com MLflow, Flask e Streamlit', en: 'Bike Demand with MLflow, Flask and Streamlit' },
    categories: ['ml'],
    cover: {
      type: 'pipeline',
      compact: true,
      title: { pt: 'Do treino ao consumo do modelo', en: 'From training to model serving' },
      badges: ['R² 0.85', 'CV 0.817'],
      steps: [
        { label: 'Pipeline' },
        { label: 'MLflow' },
        { label: 'Flask' },
        { label: 'Streamlit' },
      ],
    },
    summary: {
      pt: 'Previsão da demanda de bicicletas compartilhadas e diferentes formas de servir o modelo: registro e rastreio no MLflow, API em Flask e aplicação em Streamlit.',
      en: 'Bike-sharing demand prediction and different ways to serve the model: tracking and registry with MLflow, a Flask API and a Streamlit app.',
    },
    stack: ['Python', 'Scikit-Learn', 'MLflow', 'Flask', 'Streamlit', 'Pandas'],
    techniques: [
      { pt: 'Regressão', en: 'Regression' },
      { pt: 'Pipelines do scikit-learn', en: 'scikit-learn pipelines' },
      { pt: 'TimeSeriesSplit', en: 'TimeSeriesSplit' },
      { pt: 'MLOps', en: 'MLOps' },
    ],
    highlights: [
      { value: '0.85', label: { pt: 'R² no teste', en: 'test R²' } },
      { value: '0.817', label: { pt: 'score de validação cruzada', en: 'cross-validation score' } },
      { value: '2', label: { pt: 'interfaces de consumo (API e app)', en: 'serving interfaces (API and app)' } },
    ],
    repo: 'https://github.com/LuizFelipeMendes266/Bike-Sharing-With-MLflow-Flask-Streamlit',
    demo: null,
    caseStudy: {
      overview: {
        text: {
          pt: 'Análise do conjunto Bike Sharing Demand com foco em como consumir um modelo treinado. O modelo é registrado no MLflow, junto com métricas e imagens, e disponibilizado por uma API Flask e por uma aplicação Streamlit.',
          en: 'Analysis of the Bike Sharing Demand dataset focused on how to consume a trained model. The model is registered in MLflow, along with metrics and images, and served through a Flask API and a Streamlit app.',
        },
      },
      problem: {
        text: {
          pt: 'Prever a quantidade de bicicletas alugadas por hora a partir de clima e calendário, e mostrar caminhos práticos para levar esse modelo do notebook a quem vai usá-lo.',
          en: 'Predict hourly bike rentals from weather and calendar data, and show practical paths to take the model from the notebook to its users.',
        },
      },
      dataset: {
        text: {
          pt: 'Bike Sharing Demand, com conjuntos de treino e teste. A data foi decomposta em hora, mês e dia da semana.',
          en: 'Bike Sharing Demand, with train and test sets. The datetime was split into hour, month and weekday.',
        },
        list: [
          { pt: 'Calendário: season, holiday, workingday, hour, month, weekday', en: 'Calendar: season, holiday, workingday, hour, month, weekday' },
          { pt: 'Clima: weather, temp, atemp, humidity, windspeed', en: 'Weather: weather, temp, atemp, humidity, windspeed' },
        ],
      },
      methodology: {
        list: [
          { pt: 'Análise exploratória e seleção de features', en: 'Exploratory analysis and feature selection' },
          { pt: 'Feature "peak": horários de pico diferentes para dias úteis e fins de semana', en: '"peak" feature: different rush hours for weekdays and weekends' },
          { pt: 'Transformação log da variável resposta com TransformedTargetRegressor', en: 'Log-transformed target with TransformedTargetRegressor' },
          { pt: 'Random Forest Regressor dentro de um Pipeline do scikit-learn', en: 'Random Forest Regressor inside a scikit-learn Pipeline' },
          { pt: 'Validação cruzada com TimeSeriesSplit', en: 'Cross-validation with TimeSeriesSplit' },
        ],
      },
      implementation: {
        text: {
          pt: 'O script train.py registra o experimento "Prediction Bike" no MLflow com métricas, imagens e o modelo. O modelo registrado é consumido por uma API Flask (requisição POST) e por uma aplicação Streamlit para previsões interativas.',
          en: 'The train.py script logs the "Prediction Bike" experiment in MLflow with metrics, images and the model. The registered model is consumed by a Flask API (POST request) and by a Streamlit app for interactive predictions.',
        },
        visuals: [
          {
            type: 'pipeline',
            steps: [
              { label: 'Bike Sharing', sub: { pt: 'dados de treino', en: 'training data' } },
              { label: 'FunctionTransformer', sub: { pt: 'feature peak', en: 'peak feature' } },
              { label: 'Random Forest', sub: { pt: 'alvo em log', en: 'log target' } },
              { label: 'MLflow', sub: { pt: 'tracking + registro', en: 'tracking + registry' } },
              { label: 'Flask · Streamlit', sub: { pt: 'servir o modelo', en: 'serving' } },
            ],
          },
        ],
        images: [
          {
            src: 'assets/img/projects/bike-mlflow.webp',
            alt: { pt: 'Experimento no MLflow', en: 'MLflow experiment' },
            caption: { pt: 'Experimento registrado no MLflow.', en: 'Experiment logged in MLflow.' },
          },
          {
            src: 'assets/img/projects/bike-streamlit.webp',
            alt: { pt: 'Aplicação Streamlit', en: 'Streamlit app' },
            caption: { pt: 'Aplicação Streamlit consumindo o modelo.', en: 'Streamlit app consuming the model.' },
          },
          {
            src: 'assets/img/projects/bike-flask.webp',
            alt: { pt: 'Requisição à API Flask', en: 'Request to the Flask API' },
            caption: { pt: 'Requisição POST à API Flask.', en: 'POST request to the Flask API.' },
          },
        ],
      },
      results: {
        text: {
          pt: 'O modelo final obteve R² de 0,85 e MSE de 4667,54 no teste, com score de 0,817 na validação cruzada temporal.',
          en: 'The final model reached R² 0.85 and MSE 4667.54 on the test set, with a 0.817 time-series cross-validation score.',
        },
        visuals: [
          {
            type: 'metrics',
            items: [
              { value: '0.85', label: 'R² (test)' },
              { value: '4667.54', label: 'MSE (test)' },
              { value: '0.817', label: { pt: 'Score CV (TimeSeriesSplit)', en: 'CV score (TimeSeriesSplit)' } },
            ],
          },
        ],
        images: [
          {
            src: 'assets/img/projects/bike-test-predictions.webp',
            alt: { pt: 'Previsões no conjunto de teste', en: 'Test set predictions' },
            caption: { pt: 'Previsões aplicadas ao conjunto de teste.', en: 'Predictions on the test set.' },
          },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'credit-card-segmentation',
    featured: false,
    year: null,
    title: { pt: 'Segmentação de Clientes de Cartão de Crédito', en: 'Credit Card Customer Segmentation' },
    categories: ['ml', 'da'],
    cover: {
      type: 'scatter',
      illustrative: true,
      title: { pt: 'Clusters no espaço PCA', en: 'Clusters in PCA space' },
    },
    summary: {
      pt: 'Clusterização de clientes de cartão de crédito para descrever padrões financeiros e de relacionamento com o banco, resultando em três perfis acionáveis.',
      en: 'Clustering of credit card customers to describe financial and banking-behavior patterns, resulting in three actionable profiles.',
    },
    stack: ['Python', 'Scikit-Learn', 'SciPy', 'Pandas', 'Seaborn', 'Matplotlib'],
    techniques: [
      { pt: 'Aprendizado não supervisionado', en: 'Unsupervised learning' },
      { pt: 'K-Means, GMM, Mean Shift, hierárquico, DBSCAN', en: 'K-Means, GMM, Mean Shift, hierarchical, DBSCAN' },
      { pt: 'PCA', en: 'PCA' },
    ],
    highlights: [
      { value: '3', label: { pt: 'perfis de clientes', en: 'customer profiles' } },
      { value: '5', label: { pt: 'algoritmos comparados', en: 'algorithms compared' } },
    ],
    repo: 'https://github.com/LuizFelipeMendes266/Unsupervised-Machine-Learning-Credit-Card-Analysis',
    demo: null,
    caseStudy: {
      overview: {
        text: {
          pt: 'Análise de uma base de clientes de cartão de crédito para separar grupos com comportamentos financeiros e de relacionamento semelhantes, comparando diferentes algoritmos de clusterização.',
          en: 'Analysis of a credit card customer base to separate groups with similar financial and banking behavior, comparing several clustering algorithms.',
        },
      },
      problem: {
        text: {
          pt: 'Sem rótulos prévios, identificar segmentos de clientes que descrevam bem os padrões de limite, posse de cartões e canais de atendimento, servindo de base para ações direcionadas.',
          en: 'Without prior labels, identify customer segments that describe credit limit, card ownership and service-channel patterns, as a basis for targeted actions.',
        },
      },
      dataset: {
        text: {
          pt: 'Credit Card Customer Data (Kaggle).',
          en: 'Credit Card Customer Data (Kaggle).',
        },
        list: [
          { pt: 'Avg_Credit_Limit: limite médio de crédito', en: 'Avg_Credit_Limit: average credit limit' },
          { pt: 'Total_Credit_Cards: total de cartões', en: 'Total_Credit_Cards: number of cards' },
          { pt: 'Total_visits_bank / Total_visits_online: visitas à agência e ao site', en: 'Total_visits_bank / Total_visits_online: branch and website visits' },
          { pt: 'Total_calls_made: ligações para o atendimento', en: 'Total_calls_made: calls to customer support' },
        ],
      },
      methodology: {
        list: [
          { pt: 'Análise exploratória das variáveis', en: 'Exploratory analysis of the features' },
          { pt: 'Padronização com StandardScaler', en: 'Standardization with StandardScaler' },
          { pt: 'Comparação entre clusterização hierárquica, Mean Shift, Gaussian Mixture, K-Means e DBSCAN', en: 'Comparison of hierarchical clustering, Mean Shift, Gaussian Mixture, K-Means and DBSCAN' },
          { pt: 'PCA com 2 componentes para visualizar e avaliar a separação', en: '2-component PCA to visualize and evaluate separation' },
          { pt: 'Boxplots por cluster para caracterizar os perfis', en: 'Per-cluster boxplots to characterize profiles' },
        ],
      },
      implementation: {
        visuals: [
          {
            type: 'pipeline',
            steps: [
              { label: 'Raw data', sub: { pt: '5 variáveis de comportamento', en: '5 behavior features' } },
              { label: 'StandardScaler', sub: { pt: 'padronização', en: 'scaling' } },
              { label: { pt: '5 algoritmos', en: '5 algorithms' }, sub: { pt: 'comparação', en: 'comparison' } },
              { label: 'PCA (2D)', sub: { pt: 'avaliação visual', en: 'visual check' } },
              { label: { pt: 'Perfis', en: 'Profiles' }, sub: { pt: 'boxplots', en: 'boxplots' } },
            ],
          },
        ],
      },
      results: {
        text: {
          pt: 'Hierárquico, Mean Shift, Gaussian Mixture e K-Means tiveram resultados semelhantes; o DBSCAN não separou bem os grupos. Os clusters revelaram três perfis:',
          en: 'Hierarchical, Mean Shift, Gaussian Mixture and K-Means produced similar results; DBSCAN did not separate the groups well. The clusters revealed three profiles:',
        },
        list: [
          { pt: 'Cluster 0: limite baixo a médio, número médio de cartões, muitas visitas à agência, poucas visitas online e poucas ligações.', en: 'Cluster 0: low to medium credit limit, medium number of cards, many branch visits, few online visits and few calls.' },
          { pt: 'Cluster 1: limite baixo, poucos cartões, poucas visitas à agência, muitas visitas online e muitas ligações.', en: 'Cluster 1: low credit limit, few cards, few branch visits, many online visits and many calls.' },
          { pt: 'Cluster 2: limite alto, muitos cartões, poucas visitas à agência, muitas visitas online e poucas ligações.', en: 'Cluster 2: high credit limit, many cards, few branch visits, many online visits and few calls.' },
        ],
        visuals: [
          {
            type: 'profiles',
            features: [
              { pt: 'Limite', en: 'Credit limit' },
              { pt: 'Cartões', en: 'Cards' },
              { pt: 'Agência', en: 'Branch visits' },
              { pt: 'Online', en: 'Online visits' },
              { pt: 'Ligações', en: 'Calls' },
            ],
            // Níveis qualitativos descritos no README (0 = baixo, 1 = médio, 2 = alto)
            rows: [
              { label: 'Cluster 0', levels: [0.5, 1, 2, 0, 0] },
              { label: 'Cluster 1', levels: [0, 0, 0, 2, 2] },
              { label: 'Cluster 2', levels: [2, 2, 0, 2, 0] },
            ],
          },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'qgis-consumption-projection',
    featured: false,
    year: null,
    title: { pt: 'Projeção Geoespacial de Consumo', en: 'Geospatial Consumption Projection' },
    categories: ['da', 'de'],
    cover: { type: 'image', src: 'assets/img/projects/qgis-cover.webp', alt: { pt: 'Mapa de Campinas no QGIS', en: 'Campinas map in QGIS' } },
    summary: {
      pt: 'Projeção do consumo por setor censitário e por imóvel residencial em Campinas (SP), cruzando dados do IBGE, projeção de gastos e IPTU em um mapa no QGIS.',
      en: 'Consumption projection per census tract and per residential property in Campinas (Brazil), combining IBGE census data, expenditure projections and property tax records into a QGIS map.',
    },
    stack: ['Python', 'GeoPandas', 'Pandas', 'RegEx', 'QGIS', 'Parquet', 'GeoPackage'],
    techniques: [
      { pt: 'Análise geoespacial', en: 'Geospatial analysis' },
      { pt: 'Spatial join', en: 'Spatial join' },
      { pt: 'Segmentação por faixas de consumo', en: 'Consumption-band segmentation' },
    ],
    highlights: [
      { value: '7', label: { pt: 'faixas de consumo (F a A+)', en: 'consumption bands (F to A+)' } },
      { value: '3', label: { pt: 'fontes de dados cruzadas', en: 'data sources combined' } },
    ],
    repo: 'https://github.com/LuizFelipeMendes266/Qgis-Projection-Consumption',
    demo: null,
    caseStudy: {
      overview: {
        text: {
          pt: 'Construção de uma representação gráfica do consumo em regiões e imóveis de Campinas, Brasil, a partir do cruzamento de dados públicos e cadastrais, com o resultado final visualizado no QGIS.',
          en: 'A graphical representation of consumption across regions and properties in Campinas, Brazil, built by combining public and property records, with the final result visualized in QGIS.',
        },
        images: [
          {
            src: 'assets/img/projects/qgis-cover.webp',
            alt: { pt: 'Projeção de consumo sobre imagem de satélite', en: 'Consumption projection over satellite imagery' },
            caption: { pt: 'Projeção sobre imagem de satélite de Campinas.', en: 'Projection over a satellite image of Campinas.' },
          },
        ],
      },
      problem: {
        text: {
          pt: 'Estimar o potencial de consumo de cada área e de cada imóvel residencial de uma cidade, um insumo útil para decisões de mercado, expansão e marketing geográfico.',
          en: 'Estimate the consumption potential of every area and residential property in a city, a useful input for market, expansion and geo-marketing decisions.',
        },
      },
      dataset: {
        list: [
          { pt: 'Projeção de gastos por setor censitário (IPC)', en: 'Expenditure projection per census tract (IPC)' },
          { pt: 'Malha de setores censitários do IBGE para SP (shapefile)', en: 'IBGE census tract boundaries for São Paulo state (shapefile)' },
          { pt: 'Cadastro de IPTU de Campinas com área de terreno, uso e coordenadas', en: 'Campinas property tax (IPTU) records with lot area, use type and coordinates' },
        ],
      },
      methodology: {
        list: [
          { pt: 'Filtro do município pelo código IBGE (3509502)', en: 'Filter the city by its IBGE code (3509502)' },
          { pt: 'Número de domicílios por setor = soma das faixas de renda; gasto médio = gasto total ÷ domicílios', en: 'Households per tract = sum of income bands; average spend = total spend ÷ households' },
          { pt: 'Limpeza do IPTU com RegEx e seleção de imóveis residenciais (horizontal e vertical)', en: 'IPTU cleaning with RegEx and selection of residential properties (horizontal and vertical)' },
          { pt: 'Spatial join dos imóveis com os setores censitários', en: 'Spatial join of properties with census tracts' },
          { pt: 'Gasto por domicílio proporcional à área do terreno em relação à média do setor', en: 'Per-household spend proportional to lot area relative to the tract average' },
          { pt: 'Classificação em 7 faixas de consumo, de F a A+', en: 'Classification into 7 consumption bands, F to A+' },
        ],
      },
      implementation: {
        text: {
          pt: 'Dois notebooks em Python/GeoPandas geram camadas em GeoPackage (setores e imóveis), carregadas em um projeto QGIS com a classificação por cores.',
          en: 'Two Python/GeoPandas notebooks produce GeoPackage layers (tracts and properties), loaded into a QGIS project with color-coded classification.',
        },
        visuals: [
          {
            type: 'pipeline',
            steps: [
              { label: 'IPC + IBGE', sub: { pt: 'gasto por setor', en: 'spend per tract' } },
              { label: 'IPTU', sub: { pt: 'imóveis residenciais', en: 'residential lots' } },
              { label: 'Spatial join', sub: 'GeoPandas' },
              { label: { pt: 'Faixas F–A+', en: 'Bands F–A+' }, sub: { pt: 'gasto por domicílio', en: 'spend per household' } },
              { label: 'QGIS', sub: 'GeoPackage' },
            ],
          },
          {
            type: 'scale',
            title: { pt: 'Faixas de gasto por domicílio', en: 'Spend-per-household bands' },
            items: [
              { label: 'F', range: '0 – 2.5k' },
              { label: 'E', range: '2.5k – 5k' },
              { label: 'D', range: '5k – 10k' },
              { label: 'C', range: '10k – 25k' },
              { label: 'B', range: '25k – 50k' },
              { label: 'A', range: '50k – 100k' },
              { label: 'A+', range: '> 100k' },
            ],
          },
        ],
      },
      results: {
        text: {
          pt: 'O resultado é uma projeção de consumo para toda a cidade, com áreas e imóveis classificados por faixa de gasto (setores em azul e imóveis em vermelho no QGIS).',
          en: 'The result is a city-wide consumption projection, with areas and properties classified by spending band (tracts in blue and properties in red in QGIS).',
        },
        images: [
          {
            src: 'assets/img/projects/qgis-features.webp',
            alt: { pt: 'Setores e imóveis classificados no QGIS', en: 'Tracts and properties classified in QGIS' },
            caption: { pt: 'Representação final da projeção no QGIS.', en: 'Final projection in QGIS.' },
          },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------
   * MODELO PARA NOVO PROJETO — copie, descomente e preencha.
   * ------------------------------------------------------------------
  {
    slug: 'meu-novo-projeto',
    featured: false,
    year: 2026,
    title: { pt: 'Título', en: 'Title' },
    categories: ['ai'],
    cover: { type: 'placeholder', label: 'RAG · Agents' },
    summary: { pt: '...', en: '...' },
    stack: ['Python', 'LangGraph'],
    techniques: [{ pt: '...', en: '...' }],
    highlights: [{ value: '...', label: { pt: '...', en: '...' } }],
    repo: 'https://github.com/LuizFelipeMendes266/...',
    demo: null,
    caseStudy: {
      overview: { text: { pt: '...', en: '...' } },
      problem: { text: { pt: '...', en: '...' } },
      dataset: { text: { pt: '...', en: '...' } },
      methodology: { list: [{ pt: '...', en: '...' }] },
      implementation: { text: { pt: '...', en: '...' }, visuals: [{ type: 'pipeline', steps: [{ label: 'Retriever' }, { label: 'LLM' }] }] },
      results: { text: { pt: '...', en: '...' } },
    },
  },
  */
];
