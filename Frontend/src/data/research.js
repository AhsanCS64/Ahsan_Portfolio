// ChestMNIST-64 test scores from the one-epoch IU LoVT pilot, 20 Dec 2026.
// Keep the notebook precision for the macro averages. Each pair is [ImageNet, IU LoVT].
export const transferResults = [
  { finding: "Atelectasis", auroc: [0.603028, 0.646799], ap: [0.144230, 0.157568] },
  { finding: "Cardiomegaly", auroc: [0.592337, 0.692348], ap: [0.044234, 0.062847] },
  { finding: "Effusion", auroc: [0.705188, 0.734420], ap: [0.248085, 0.284154] },
  { finding: "Consolidation", auroc: [0.618319, 0.658379], ap: [0.070459, 0.076415] },
  { finding: "Edema", auroc: [0.696701, 0.711174], ap: [0.048651, 0.048326] },
];

export const lovt = {
  name: "LoVT",
  paper: "https://arxiv.org/abs/2112.02889",
  code: "https://github.com/philip-mueller/lovt",
};

export const experiments = [
  {
    name: "GLoRIA",
    topic: "Matching words to image regions",
    note: "I trained GLoRIA with and without word–region alignment. Across three random seeds and 351 held-out image–report pairs, the matching report appeared in the top ten results 7.03% of the time without local alignment and 7.31% with it.",
    paper: "https://openaccess.thecvf.com/content/ICCV2021/html/Huang_GLoRIA_A_Multimodal_Global-Local_Representation_Learning_Framework_for_Label-Efficient_Medical_ICCV_2021_paper.html",
    code: "https://github.com/marshuang80/gloria",
  },
  {
    name: "MedCLIP",
    topic: "Fine-tuning the image and text projections",
    note: "I froze both encoders and tuned the projection heads and temperature. On a held-out ChestMNIST subset, macro AUROC rose from 0.3535 to 0.8081. The model still scored below an always-negative baseline on exact-match accuracy.",
    paper: "https://aclanthology.org/2022.emnlp-main.256/",
    code: "https://github.com/RyanWangZf/MedCLIP",
  },
  {
    name: "BioViL",
    topic: "Locating a phrase on an X-ray",
    note: "I used the released checkpoint to map a phrase to a region on one Open-i X-ray. The heatmap reached 0.455 mean intersection over union against the reference box. I also ran zero-shot classification on 12 selected examples.",
    paper: "https://arxiv.org/abs/2204.09817",
    code: "https://github.com/microsoft/hi-ml/tree/b67c1d27c6b17d8e8ff01f8c507f3cabdb307388/hi-ml-multimodal",
  },
  {
    name: "CheXzero",
    topic: "Testing how prompt wording changes predictions",
    note: "I tried two pairs of pneumonia prompts on the same 12 Open-i images. Rewording the prompts moved one positive case below the 0.5 cutoff, even though the model still ranked every positive case above every negative case.",
    paper: "https://doi.org/10.1038/s41551-022-00936-9",
    code: "https://github.com/rajpurkarlab/CheXzero",
  },
  {
    name: "CXR-CLIP",
    topic: "Zero-shot classification on ChestMNIST",
    preliminary: true,
    note: "I tested a pretrained ResNet-50 checkpoint on 2,500 ChestMNIST images. AUROC ranged from 0.655 for atelectasis to 0.826 for pleural effusion across five findings. I still need to verify the results in a fresh run.",
    paper: "https://arxiv.org/abs/2310.13292",
    code: "https://github.com/Soombit-ai/cxr-clip",
  },
  {
    name: "KAD",
    topic: "Using medical knowledge to classify X-rays",
    preliminary: true,
    note: "I evaluated the released KAD-224 model on 2,500 ChestMNIST images across five findings. A repeat run and a check for overlap between the model’s training data and the test images are still pending.",
    paper: "https://www.nature.com/articles/s41467-023-40260-7",
    code: "https://github.com/xiaoman-zhang/KAD",
  },
];

export const foundations = [
  { name: "FaceNet", focus: "Metric learning with triplet loss", url: "https://arxiv.org/abs/1503.03832" },
  { name: "SimCLR", focus: "Image augmentations and NT-Xent loss", url: "https://arxiv.org/abs/2002.05709" },
  { name: "SimCSE", focus: "Sentence embeddings and dropout as augmentation", url: "https://arxiv.org/abs/2104.08821" },
  { name: "MoCo", focus: "Momentum encoders and queues of negative examples", url: "https://arxiv.org/abs/1911.05722" },
  { name: "BYOL", focus: "Learning from two views without negative pairs", url: "https://arxiv.org/abs/2006.07733" },
  { name: "SimSiam", focus: "Siamese networks and stop-gradient", url: "https://arxiv.org/abs/2011.10566" },
  { name: "CLIP", focus: "Image–text alignment and zero-shot transfer", url: "https://arxiv.org/abs/2103.00020" },
];
