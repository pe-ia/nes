/* Week 11, Advanced Embedded AI: quiz bank and interactive labs. */
(function () {
  "use strict";
  const h = NES.h;

  /* =====================================================================
     QUIZ BANK
     Each option: [text, isCorrect, explanation]
     ===================================================================== */
  const QUIZ = {
    recap: [
      {
        q: "The lecture's subtitle is \"When On-Device AI is not Enough\". Which idea from earlier lectures does it build on to go beyond a single device?",
        options: [
          ["The cloud-fog-edge continuum: computing and AI distributed between cloud, fog and edge as the application needs", true, "Slide 5 recalls exactly this picture (Week 1 and Week 8). The rest of the lecture is about using several tiers and several edge nodes together."],
          ["The idea that every model must be trained on the microcontroller itself", false, "Week 8 trained in the cloud and deployed to the device. On-device training was a special case, not the starting point of this lecture."],
          ["The CAN bus arbitration scheme from the wired lecture", false, "Arbitration decides who may transmit on a shared wire. It has nothing to do with where AI computation runs."],
          ["The rule that an embedded system should never depend on a network", false, "The course is about networked embedded systems. This lecture deliberately uses the network to share inference work."],
        ],
      },
    ],
    "training-inference": [
      {
        q: "Which statement describes the <em>inference</em> phase as the slides define it?",
        options: [
          ["The model is updated using large datasets and specific algorithms", false, "That is the training phase: \"training a machine learning model with large datasets and updating it using specific algorithms\"."],
          ["The dataset is collected and labelled", false, "Data collection comes before training in the lifecycle. Inference uses a model that is already trained."],
          ["The trained model is deployed, accepts new data and produces predictions", true, "Slide 6: deployment of the trained model in real-world scenarios; it accepts new data and produces predictions."],
          ["The hyperparameters are tuned", false, "Hyperparameters are an input of the training phase in the slide's flow chart, not of prediction."],
        ],
      },
      {
        q: "How does the slide compare the resource needs of the two phases?",
        options: [
          ["Inference is more computationally intensive than training", false, "The slide says the opposite. One prediction is one forward pass; training repeats forward and backward passes over the whole dataset many times."],
          ["Both need the same resources, because the same network is used", false, "Same network, very different work: training also computes gradients and updates weights, over many examples and epochs."],
          ["Training needs no data, inference needs large datasets", false, "Reversed: training needs the large dataset; inference takes one new input at a time."],
          ["Inference is less computationally intensive compared to the training phase", true, "This is the slide's wording, and the reason inference can run on phones and microcontrollers while training usually stays in the cloud."],
        ],
      },
    ],
    "why-inference": [
      {
        q: "Which of these is <em>not</em> one of the three reasons on slide 8 for caring about inference?",
        options: [
          ["Train once, infer many times", false, "This is reason 1 on the slide."],
          ["Inference needs larger datasets than training", true, "Right, this one is not on the slide, and it is not true either: inference works on one new input at a time, and the large dataset belongs to training."],
          ["Need to get responses to the user quickly", false, "This is reason 3 on the slide."],
          ["Inference on low-power edge devices", false, "This is reason 2 on the slide."],
        ],
      },
      {
        q: "A model costs a fixed amount to train and a small amount for every request it answers. What does \"train once, infer many times\" imply for a popular service?",
        options: [
          ["The training cost is the only cost that matters", false, "Training is paid once. A popular service answers millions of requests, and each one costs compute and energy again."],
          ["Inference becomes free once training is finished", false, "A trained model still needs hardware, energy and time for every prediction."],
          ["The total inference cost keeps growing with use and can overtake the one-off training cost", true, "Every request pays again. Multiply a tiny per-request cost by enough requests and it exceeds any fixed training bill, which is why inference efficiency matters so much."],
          ["The model must be retrained for every request", false, "\"Train once\" means the opposite: the same trained model serves many requests."],
        ],
      },
    ],
    metrics: [
      {
        q: "\"How long does it take to get a prediction for a single example?\" Which metric is this?",
        options: [
          ["Latency", true, "Slide 9: latency is how long it takes to get a prediction for a single example."],
          ["Throughput", false, "Throughput counts how many examples can be classified in some amount of time. It is about volume, not about one example's wait."],
          ["Model size", false, "Model size is the memory needed to store or transmit the model."],
          ["Accuracy", false, "Accuracy is about how often the prediction is right, not how long it takes."],
        ],
      },
      {
        q: "Under which condition does the slide say inference accuracy can be close to test accuracy?",
        options: [
          ["If the model is quantised to 8 bits", false, "Quantisation tends to cost a little accuracy; it is not a condition for matching test accuracy."],
          ["If the data come from the same distribution", true, "The test set stands in for future data. If the data seen in the field look different (a new environment, a drifting sensor), the test accuracy no longer applies."],
          ["If the device has an AI accelerator", false, "An accelerator changes speed and energy. The same model gives the same predictions wherever it runs."],
          ["If the throughput is high enough", false, "Throughput and accuracy are separate metrics; classifying faster does not make the answers more right."],
        ],
      },
    ],
    "inference-vs-network": [
      {
        q: "A camera sends frames over a 2 Mbit/s link to an edge server that can run 200 inferences per second. Each frame is 250 kB (2 Mbit). How many frames per second does the whole system process?",
        options: [
          ["200, the inference throughput", false, "The server could do 200, but only one frame per second arrives: 2 Mbit/s divided by 2 Mbit per frame."],
          ["100, the average of both", false, "There is no averaging: frames that never arrive cannot be processed."],
          ["201, the sum of both", false, "Throughputs of stages in a chain do not add. The chain is as fast as its slowest stage."],
          ["About 1, limited by the network throughput", true, "Network throughput here is 1 frame per second. End to end, the slowest stage sets the pace, which is why inference throughput and network throughput must not be confused."],
        ],
      },
      {
        q: "A team moves inference from a slow device (120 ms per frame) to a fast server (35 ms per frame) and is surprised that users do not see 35 ms. What did they forget?",
        options: [
          ["That throughput and latency are the same metric", false, "They are different metrics, but that is not the cause here: the missing piece is the network part of the latency."],
          ["That servers always run models less accurately", false, "The same model gives the same predictions. The surprise is about time, not accuracy."],
          ["That inference latency grows when the model is moved", false, "Inference latency fell from 120 ms to 35 ms. What was added is communication."],
          ["That inference latency and network latency are different quantities that add up", true, "The frame must travel to the server and the result back, and it may wait in a queue. Slide 42: T_total = T_network + T_queue + T_preprocess + T_inference + T_postprocess."],
        ],
      },
    ],
    tradeoffs: [
      {
        q: "What does the slide say about the \"best\" way to do AI inference?",
        options: [
          ["The cloud is always best", false, "The cloud is strong on compute but pays in latency, bandwidth, privacy and connectivity. It is one option, not the universal best."],
          ["There is no one-size-fits-all best way; we need to decide which metric we value the most", true, "Slide 11 says both sentences. The design starts from the application's priorities."],
          ["The best way is the one with the highest accuracy", false, "Accuracy is one of six metrics. A highly accurate model that misses its deadline or drains the battery is not the best choice."],
          ["The best way is the one with the lowest latency", false, "Sometimes, for a latency-sensitive application. A battery-powered or cost-driven application may choose differently."],
        ],
      },
      {
        q: "According to the slide, what is typical of the \"techniques\" used to improve inference?",
        options: [
          ["They have some trade-off where some metrics get better and others get worse", true, "For example, a bigger model raises accuracy but worsens latency, size, energy and cost."],
          ["They only ever affect accuracy", false, "Techniques such as quantisation, batching or offloading move several metrics, often in opposite directions."],
          ["They improve every metric at once", false, "The slide says most techniques \"do not give free improvements\"."],
          ["They work only in the cloud", false, "Many of them (quantisation, pruning) exist precisely to make models fit on small devices."],
        ],
      },
    ],
    "why-cloud": [
      {
        q: "Which of these is among the reasons the slide lists for running inference in the cloud?",
        options: [
          ["Sensitive data stays local", false, "That is a driver for <em>edge</em> computing (privacy / security). In the cloud the data leaves the device."],
          ["It works without any network connection", false, "The cloud is only reachable over the network. Slides 13 and 14 show what happens when the connection fails."],
          ["Massive model sizes, specialized hardware and elastic scalability", true, "These are items 1 to 3 of the slide's list, followed by rapid model updates. The cloud offers large amounts of compute and makes it easy to access and reliable."],
          ["The round-trip time is avoided", false, "Avoiding the round trip is the latency argument for the edge, not for the cloud."],
        ],
      },
      {
        q: "What is the message of the screenshots on the \"Cloud computing is great, but...\" slides?",
        options: [
          ["Cloud models are less accurate than local ones", false, "The screenshots show errors and outages, not wrong answers. Cloud models are usually the larger, more capable ones."],
          ["A cloud-only service fails visibly when the network or the cloud capacity is unavailable", true, "\"Network error\", \"connection error\", \"something went wrong\", \"at capacity right now\": the user gets nothing when the path to the cloud or the cloud itself is not available."],
          ["Cloud services are too expensive for consumers", false, "Cost is a real metric, but the screenshots are about connectivity and capacity."],
          ["Phones cannot display results from the cloud", false, "They can; the screenshots show the cases where no result arrives."],
        ],
      },
    ],
    "edge-computing": [
      {
        q: "A factory's control loop must keep working when the Internet link to the cloud goes down. Which edge computing driver from slide 15 is this?",
        options: [
          ["Bandwidth", false, "Bandwidth is about optimising communication to and from the cloud, for example sending less data."],
          ["Privacy / security", false, "That driver is about sensitive data staying local."],
          ["Latency", false, "Latency is about avoiding the round-trip time. Here the link is gone entirely."],
          ["Connectivity", true, "\"Continued processing (in some cases) despite lack of connectivity to the cloud.\""],
        ],
      },
      {
        q: "How does the slide describe the basic idea of edge computing?",
        options: [
          ["Move all data to one large central data centre", false, "That is the cloud model that edge computing complements."],
          ["Replace all networks with direct cables", false, "Edge computing is about where computing happens, not about replacing wireless with wires."],
          ["Push applications, data and computing power to the edge of the Internet, near mobile devices, sensors and end users", true, "This is the slide's sentence. Processing close to where data originates is what gives the four drivers."],
          ["Run every application on the sensor itself, with no other machines involved", false, "The edge layer consists of edge nodes and servers near the devices. On-sensor inference is one end of the spectrum, not the definition."],
        ],
      },
    ],
    "ei-levels": [
      {
        q: "In the pyramid of slide 16, which levels are marked \"training on the cloud\"?",
        options: [
          ["Levels 1 to 3", true, "Cloud-edge co-inference, in-edge co-inference and on-device inference: the brace on the slide groups these three. Only the inference moves; the model is still trained in the cloud."],
          ["Only level 6", false, "Level 6 is \"all on-device\": nothing happens in the cloud there."],
          ["Levels 4 to 6", false, "From level 4 (cloud-edge co-training) upward, training itself moves out of the cloud."],
          ["All six levels", false, "Levels 4 to 6 move training to the edge or the device."],
        ],
      },
      {
        q: "What changes as you move <em>up</em> the pyramid?",
        options: [
          ["The amount of data offloading is reduced, or its path is shortened", true, "The arrow at the side of the pyramid reads \"reduced amount or shorten path of data offloading\". At the top, all on-device, nothing is offloaded."],
          ["Models become larger", false, "The opposite is usually needed: the closer to the device, the less memory and compute there is."],
          ["More of the work moves to the cloud", false, "The base of the pyramid is cloud intelligence. Each level up moves work away from the cloud."],
          ["Accuracy increases automatically", false, "The levels describe where training and inference happen, not how accurate the model is."],
        ],
      },
    ],
    "edge-devices": [
      {
        q: "Running inference on the user's smartphone is good for user privacy. For whom is it <em>not</em> as good, according to the slide?",
        options: [
          ["Users with a slow Internet connection", false, "They benefit: on-device inference does not need the connection."],
          ["Network operators", false, "The slide does not mention operators; less traffic is, if anything, less load for them."],
          ["Companies that want to keep their models private", true, "To run on the phone, the model must be shipped to the phone, where it can be inspected or copied."],
          ["Users who want personalised models", false, "The slide lists personalised models as something on-device inference can be used for."],
        ],
      },
      {
        q: "Which metric becomes \"more of an issue\" when inference runs on a laptop or smartphone?",
        options: [
          ["The number of training epochs", false, "That belongs to training, which the slide does not move to the phone in its bullet points."],
          ["Network throughput", false, "On-device inference removes the network from the path."],
          ["Elastic scalability", false, "That is a property of the cloud. One phone serves one user."],
          ["The size of the model, because of limited smartphone memory", true, "The slide names model size and limited smartphone memory explicitly."],
        ],
      },
    ],
    "mcu-inference": [
      {
        q: "Why does the slide's surveillance camera run inference at the source?",
        options: [
          ["Because cameras cannot connect to the cloud", false, "They can. The point is that they should not have to send everything."],
          ["Because we do not want to stream the video to the cloud, especially if most of it is not interesting", true, "A model on the camera can discard the uninteresting video and report only what matters."],
          ["Because cloud models cannot process video", false, "They can, and with larger models. The cost is in getting the video there."],
          ["Because inference at the source needs no energy", false, "It needs energy, and the slide stresses that energy use is very important here."],
        ],
      },
      {
        q: "Which metric does the slide single out as very important for inference on embedded systems (MCUs)?",
        options: [
          ["Elastic scalability", false, "That is a cloud property and not on this slide."],
          ["Training throughput", false, "The slide is about inference on the sensor; training is not done there in this picture."],
          ["Energy use", true, "\"Energy use is very important here.\" A sensor node often lives on a battery or harvested energy."],
          ["Number of users served", false, "An embedded sensor serves its own data stream, not many users."],
        ],
      },
    ],
    lifecycle: [
      {
        q: "Which two steps does the Edge AI / TinyML lifecycle add between training and deployment, compared with the traditional ML lifecycle?",
        options: [
          ["Model conversion and model optimization", true, "The trained model must be converted into a format the target can run and optimised (for example quantised) to fit its memory and compute."],
          ["Data cleaning and data labelling", false, "Data processing is the first step of both lifecycles."],
          ["Model serving and model monitoring", false, "Serving comes after deployment in both lifecycles; in the edge one it is \"on-device model serving\"."],
          ["Cloud provisioning and load balancing", false, "Those are cloud operations, not steps of the TinyML lifecycle on the slide."],
        ],
      },
      {
        q: "According to the slide's comparison table, roughly how much less memory does a microcontroller have than a microprocessor platform?",
        options: [
          ["About 10 times less", false, "About 10x is the ratio the slide gives for compute (1 GHz to 4 GHz versus 1 MHz to 400 MHz)."],
          ["About 10 000 times less", true, "512 MB to 64 GB versus 2 KB to 512 KB: the slide marks the memory ratio as about 10 000x. This gap is why conversion and optimization are needed."],
          ["About 1000 times less", false, "About 1000x is the ratio the slide gives for power (30 W to 100 W versus 150 µW to 23.5 mW)."],
          ["About the same", false, "The whole point of the table is how large the gap is."],
        ],
      },
    ],
    definitions: [
      {
        q: "How does the slide distinguish \"Edge AI\" from \"Edge Intelligence\"?",
        options: [
          ["They are exact synonyms with one agreed definition", false, "The slide warns that the distinction is not universally strict, but it does give two different descriptions."],
          ["Edge AI happens in the cloud, Edge Intelligence on the device", false, "Both are about the edge."],
          ["Edge AI is training, Edge Intelligence is inference", false, "Neither term is defined by the training versus inference split."],
          ["Edge AI is executing AI algorithms in edge environments; Edge Intelligence is the broader ability of edge systems to process data, infer insights and make autonomous decisions", true, "Edge AI is the execution (models, accelerators); Edge Intelligence is the broader system-level concept."],
        ],
      },
      {
        q: "The quoted 6G whitepaper definition says edge intelligence serves two purposes. Which?",
        options: [
          ["Reducing hardware cost and model size", false, "Neither appears in the quoted definition."],
          ["Replacing the cloud entirely", false, "The definition does not say that, and slide 21 states that the cloud is still essential."],
          ["Increasing training throughput and accuracy", false, "The definition is about data collection, caching, processing and analysis close to the data, not about training speed."],
          ["Enhancing the quality and speed of data processing, and protecting the privacy and security of data", true, "\"...with the purpose of enhancing the quality and speed of data processing and to protect the privacy and security of data.\""],
        ],
      },
    ],
    "cloud-essential": [
      {
        q: "In the three-level figure of slide 21, what distinguishes the model at the edge level from the model at the cloud level?",
        options: [
          ["The edge model is untrained, the cloud model is trained", false, "Both are labelled \"well-trained\" in the figure."],
          ["The edge has a well-trained small DNN, the cloud a well-trained large DNN", true, "The edge returns \"results directly from edge\" with a small model; the cloud returns \"results from cloud\" with a large one, or finishes the higher DNN layers for the edge."],
          ["The edge runs the higher-level DNN layers, the cloud the low-level ones", false, "Reversed: the low-level layers are at the edge, the higher-level layers in the cloud."],
          ["There is no model at the edge level", false, "The edge level has both a small DNN and the low-level layers of a split DNN."],
        ],
      },
    ],
    offloading: [
      {
        q: "Slide 22 names two forms of offloading for heavy models on constrained devices. Which pair is it?",
        options: [
          ["Distributing the neural network's execution across devices, edge servers and cloud; and offloading the data to be inferenced to peers, edge or cloud", true, "Either the network itself is split across machines, or the input data is sent to a machine that runs the whole model."],
          ["Compressing the model, and pruning the model", false, "Those shrink the model so it fits locally. Offloading moves work to other machines."],
          ["Training in the cloud, and training on the device", false, "The slide is about inference with heavy models, not about where training happens."],
          ["Caching results, and deleting old data", false, "Caching is the next slide's topic and is not a form of offloading."],
        ],
      },
      {
        q: "A sensor node asks a neighbouring sensor node of the same kind to run part of its inference. Which pattern from the slide's figure is this?",
        options: [
          ["D2C offloading", false, "D2C is device to cloud."],
          ["D2E offloading", false, "D2E is device to an edge server, a more capable machine than a peer device."],
          ["D2D offloading", true, "Device to device: peers help each other."],
          ["Hybrid offloading", false, "Hybrid mixes several targets (device, edge and cloud). Here only a peer device is involved."],
        ],
      },
    ],
    "caching-deployment": [
      {
        q: "Where, according to slide 23, are the collected data stored in edge caching?",
        options: [
          ["Only in a central cloud data warehouse", false, "The slide is about keeping data near the users, on the edge."],
          ["On edge devices and microclouds", true, "\"Data generated by mobile users and gathered from surrounding environments are collected and stored on edge devices and microclouds\", then processed to provide services for end users."],
          ["Nowhere: they are processed and discarded immediately", false, "Caching means storing. The figure shows a store step between collection and processing."],
          ["On the end users' paper records", false, "The cache in the figure is made of smartphones, micro vehicle clouds, UAVs and AUVs."],
        ],
      },
      {
        q: "What are the \"deployment issues of intelligent edge\" on slide 24?",
        options: [
          ["Which programming language to use for training", false, "The slide is not about languages."],
          ["How to collect more training data", false, "Data collection belongs to the caching slide and to training, not to deployment."],
          ["How to make the cloud larger", false, "The issue is placing models across edge nodes and devices."],
          ["How and where to deploy DL models for optimising edge computing networks (systems)", true, "With many edge nodes and end devices, somebody has to decide which model runs where. Part 4 of the lecture is one answer."],
        ],
      },
    ],
    chips: [
      {
        q: "In the chart on slide 25, which device category is highlighted for 2024, growing from 50 to 250 million units?",
        options: [
          ["Smartphone", false, "Smartphones are the largest category (500 to 1,000 million) but they only double."],
          ["Tablet", false, "Tablets grow from 75 to 100 million."],
          ["Enterprise edge", true, "The slide puts a red box around the enterprise edge bar of 250 million units, five times the 2020 figure."],
          ["Wearable", false, "Wearables double from 50 to 100 million."],
        ],
      },
    ],
    accelerators: [
      {
        q: "How does slide 27 characterise the three processors?",
        options: [
          ["CPU: parallelized scalar multiplication; GPU: parallelized vector multiplication; TPU: parallelized matrix multiplication", true, "A few threads doing single multiplications, many thread blocks doing vectors, and matrix multiply units doing whole matrices."],
          ["CPU: matrix; GPU: scalar; TPU: vector", false, "Mixed up. The CPU is the scalar one and the TPU the matrix one."],
          ["All three do the same thing at different clock speeds", false, "The figure shows a difference in structure, not just in clock speed."],
          ["CPU: training; GPU: inference; TPU: storage", false, "All three are shown multiplying; the slide is about how parallel the multiplication is."],
        ],
      },
      {
        q: "Why does hardware built for matrix multiplication suit neural networks?",
        options: [
          ["Because a layer of a neural network is essentially a matrix multiplication", true, "Each layer multiplies its inputs by a weight matrix (Week 8). Hardware that does whole matrices at once matches the workload."],
          ["Because neural networks need no memory", false, "They need memory for weights and activations; the slide's figure shows memory under each processor."],
          ["Because matrices are only used during training", false, "Inference is also a chain of matrix multiplications."],
          ["Because it removes the need for preprocessing", false, "Preprocessing still happens, typically on the CPU (slide 32)."],
        ],
      },
    ],
    "hetero-nodes": [
      {
        q: "Which accelerator belongs to which board in the slide's table?",
        options: [
          ["Coral Dev Board: GPU; Jetson Nano: VPU; UP Squared: TPU", false, "All three are shifted by one."],
          ["All three use the same NVIDIA GPU", false, "The point of the slide is that they are different: a TPU, a GPU and a VPU."],
          ["Coral Dev Board: Edge TPU; Jetson Nano: GPU; UP Squared AI Edge X: Myriad X VPU", true, "Google Edge TPU coprocessor (4 TOPS, int8), NVIDIA Maxwell GPU with 128 CUDA cores, and an integrated Movidius Myriad X VPU."],
          ["None of them has an accelerator; they are CPU-only", false, "Each has a CPU plus a different accelerator."],
        ],
      },
      {
        q: "The Edge TPU is listed as \"4 TOPS (int8)\". What does the \"int8\" tell you about the models it runs?",
        options: [
          ["They must have exactly 8 layers", false, "int8 is a number format, not a layer count."],
          ["They run 8 times faster than on a CPU", false, "No speed-up factor is implied by the data type."],
          ["They may use at most 8 MB of memory", false, "int8 says nothing about the memory limit; the board has 1 GB of RAM."],
          ["They must be quantised to 8-bit integers", true, "The accelerator computes with 8-bit integers, so a float32 model must be fully quantised first (Week 8). This is part of why each board needs its own conversion pipeline."],
        ],
      },
    ],
    "hw-sw": [
      {
        q: "Which toolchain does the slide associate with which board?",
        options: [
          ["Jetson Nano: OpenVINO; Edge TPU: TensorRT; UP Board: TensorFlow Lite", false, "All three are swapped."],
          ["Jetson Nano: TensorRT; Edge TPU: TensorFlow Lite; UP Board: OpenVINO", true, "Three boards, three different software pipelines for compiling the same model."],
          ["All three use TensorFlow Lite", false, "Only the Edge TPU pipeline on the slide uses TensorFlow Lite."],
          ["None needs a toolchain: models run unchanged", false, "The slide says each board has a different software pipeline for compiling the ML models."],
        ],
      },
      {
        q: "Which is one of the \"major implications\" of hardware and software heterogeneity on slide 31?",
        options: [
          ["All boards deliver identical inference latency", false, "The slide says AI inference latency may vary from board to board."],
          ["Models can be moved between boards without any conversion", false, "The slide says full out-of-the-box interoperability is impossible."],
          ["Lack of seamless AI inference provisioning and offloading", true, "Because each board needs its own compiled model and performs differently, handing a job from one node to another is not seamless. Slide 49's abstraction layer addresses this."],
          ["Accelerators make the CPU unnecessary", false, "Not on the slide, and slide 32 shows the CPU still does pre- and postprocessing."],
        ],
      },
    ],
    pipeline: [
      {
        q: "On slide 32's timeline, which steps are drawn on the CPU lane even when an accelerator does the inference?",
        options: [
          ["Processing the input data and transforming the output data", true, "Step 1 (resize, normalize, colour-space conversion) and step 5 (transform output data) sit on the CPU lane. That is why speeding up only the inference has limits."],
          ["ML model loading and inference computation", false, "Both are on the AI inference processor lane."],
          ["Loading the processed input and passing it to the model", false, "Steps 2 and 3 are on the AI inference processor lane."],
          ["None: everything runs on the accelerator", false, "The slide's headline is that AI inference is more than executing a neural network."],
        ],
      },
      {
        q: "One frame takes 15 ms preprocessing, 85 ms inference and 10 ms postprocessing on a CPU. An accelerator makes only the inference step infinitely fast and adds no overhead. What is the best possible end-to-end time?",
        options: [
          ["0 ms", false, "Only the inference step vanishes. Pre- and postprocessing remain."],
          ["25 ms", true, "15 ms + 0 ms + 10 ms. The end-to-end speed-up is capped at 110 / 25 = 4.4 times however fast the accelerator is, and real overhead makes it worse."],
          ["85 ms", false, "85 ms is the part that was removed, not what is left."],
          ["110 ms", false, "That is the original total; the inference step has been removed from it."],
        ],
      },
    ],
    "same-model": [
      {
        q: "In slide 33's table the GPU runs inference in 20 ms instead of the CPU's 85 ms. Why is its total (55 ms) only half of the CPU's (110 ms) and not a quarter?",
        options: [
          ["Because the GPU's postprocessing is much slower", false, "Postprocessing is 10 ms on both."],
          ["Because the GPU runs a different, larger model", false, "The slide's premise is the same AI model on different devices."],
          ["Because the table has an arithmetic error", false, "25 + 20 + 10 = 55 and 15 + 85 + 10 = 110. The numbers are consistent."],
          ["Because preprocessing and postprocessing are not accelerated, and preprocessing is even slower on the GPU device (25 ms versus 15 ms)", true, "35 ms of the GPU's 55 ms is spent outside the inference step. A 4.25 times faster inference gives only a 2 times faster frame."],
        ],
      },
      {
        q: "On the GPU device of slide 33, which part of the frame time is the largest?",
        options: [
          ["Inference, at 20 ms", false, "Inference is 20 ms, but one part is larger."],
          ["All three parts take the same time", false, "They are 25 ms, 20 ms and 10 ms."],
          ["Postprocessing, at 10 ms", false, "Postprocessing is the smallest part on the GPU device."],
          ["Preprocessing, at 25 ms", true, "25 ms preprocessing, 20 ms inference, 10 ms postprocessing. Once inference is accelerated, the CPU-side work and the data handling become the bottleneck."],
        ],
      },
    ],
    energy: [
      {
        q: "Using E<sub>frame</sub> = P<sub>avg</sub> × T<sub>frame</sub>: a device draws 12 W on average and needs 55 ms per frame. How much energy does one frame cost?",
        options: [
          ["0.22 J", false, "That would be 12 W divided by 55, with the units mixed up. Multiply power by time in seconds."],
          ["0.66 J", true, "12 W × 0.055 s = 0.66 J. This is the GPU row of the slide."],
          ["6.6 J", false, "A factor of ten too large: 55 ms is 0.055 s, not 0.55 s."],
          ["660 J", false, "That multiplies by 55 as if it were seconds. 55 ms is 0.055 s."],
        ],
      },
      {
        q: "With the slide's values, which device would you choose for a <em>battery-powered</em> application?",
        options: [
          ["The Edge TPU, because it has the lowest energy per frame", true, "0.14 J per frame, about a quarter of the CPU's 0.55 J and a fifth of the GPU's 0.66 J. The same battery processes roughly four to five times as many frames."],
          ["The CPU-only device, because it has the lowest power draw", false, "5 W is not the lowest (the Edge TPU draws 4 W), and what matters for a battery is energy per frame: 0.55 J here."],
          ["The GPU, because it is twice as fast as the CPU", false, "It is twice as fast but draws 12 W, so a frame costs 0.66 J: the most of the three. Faster is not the same as more efficient."],
          ["It makes no difference; all three use the same energy", false, "0.55 J, 0.66 J and 0.14 J differ by up to a factor of 4.7."],
        ],
      },
      {
        q: "The slide also asks about \"an application minimizing hardware cost\". What can be said with the slide's numbers?",
        options: [
          ["The Edge TPU is certainly the cheapest, because it is the fastest", false, "Speed says nothing about price, and the slide gives no prices."],
          ["The GPU is certainly the cheapest, because it draws the most power", false, "Power draw is not price either."],
          ["The slide gives no prices; the CPU-only device is the natural candidate because it needs no accelerator, if 110 ms per frame is acceptable", true, "Latency and energy are in the table, cost is not. Without an extra accelerator chip the CPU-only option needs the least hardware, at the price of the worst latency."],
          ["Hardware cost can be computed as P<sub>avg</sub> × T<sub>frame</sub>", false, "That product is energy per frame in joules, not a price."],
        ],
      },
    ],
    "orchestration-3c": [
      {
        q: "What do the three Cs in \"3C\" stand for?",
        options: [
          ["Cloud, core and client", false, "Those are places in a network, not the three resources the slide wants orchestrated together."],
          ["Computing, caching and communication", true, "Their joint orchestration \"is crucial across the cloud-to-things continuum\"."],
          ["Cost, capacity and coverage", false, "Not the slide's terms."],
          ["CPU, cache memory and clock", false, "Those are parts of a processor. The slide's caching is about storing data at the edge, and communication is the network."],
        ],
      },
      {
        q: "Why does slide 37 call traditional computing infrastructure orchestration insufficient?",
        options: [
          ["It cannot start containers", false, "Starting workloads is what traditional orchestration does well."],
          ["It ignores CPU load", false, "CPU load is exactly what it looks at. What it tends to ignore is the network."],
          ["It only works on microcontrollers", false, "Traditional orchestration comes from data centres, the opposite end of the continuum."],
          ["It must also account for network dynamics to avoid bottlenecks", true, "Placing a job on the least loaded machine is not enough if the path to that machine is slow or unstable. \"Network latency is tricky!!\""],
        ],
      },
    ],
    "distributed-edge": [
      {
        q: "What does the slide say earlier studies of distributed edge AI mostly looked at?",
        options: [
          ["Many heterogeneous edge nodes with realistic networks", false, "That is what the slide says was missing."],
          ["Only training, never inference", false, "The slide is about inference scenarios; its criticism concerns their simplicity."],
          ["Theoretical models and simple scenarios with a single device or edge interacting with the cloud", true, "Not many scenarios involved multiple edge nodes, and hardware heterogeneity and networking aspects were often not considered."],
          ["Only microcontrollers without any network", false, "The scenarios it describes do involve an edge or the cloud."],
        ],
      },
      {
        q: "In slides 38 and 39, what is kept in the cloud?",
        options: [
          ["The models' repository", true, "The cloud holds the repository (model 1 to model 4) from which the edge nodes obtain their models; the inference itself is executed on the edge nodes."],
          ["The end devices", false, "End devices are at the bottom, sending inference requests."],
          ["Every inference computation", false, "Inference execution is drawn on the edge nodes."],
          ["Nothing: the cloud is not in the picture", false, "The cloud is at the top of both figures."],
        ],
      },
    ],
    latency: [
      {
        q: "Which two components make up latency according to slide 41?",
        options: [
          ["Communication latency (data exchange) and computing latency (AI inference execution)", true, "Slide 42 then splits them: T_network and T_queue on one side, T_preprocess, T_inference and T_postprocess on the other."],
          ["Training latency and labelling latency", false, "Neither is part of serving an inference request."],
          ["Download latency and installation latency", false, "Those concern getting a model onto a device once, not each request."],
          ["Boot latency and shutdown latency", false, "Not components of a request's latency."],
        ],
      },
      {
        q: "Which latency requirements does the slide give as examples?",
        options: [
          ["Voice assistants within 10 ms; autonomous driving within 200 ms", false, "Swapped. The stricter bound belongs to the safety-critical case."],
          ["Both within 1 second", false, "Both examples on the slide are much stricter."],
          ["Voice assistants within 200 ms; Tactile Internet and autonomous driving below 10 ms", true, "A conversation tolerates a fifth of a second; control of a vehicle or a remote touch does not."],
          ["Voice assistants within 2 s; autonomous driving within 1 s", false, "Not the slide's numbers; autonomous driving is given as below 10 ms."],
        ],
      },
    ],
    reliability: [
      {
        q: "Which key aspects of reliability does slide 43 list?",
        options: [
          ["Model size, accuracy and cost", false, "Those are inference metrics from slide 9."],
          ["Privacy, security and personalisation", false, "Those come from the on-device inference slide."],
          ["Latency, bandwidth and throughput", false, "Those describe network performance, not reliability."],
          ["Error rates, uptime and fault tolerance", true, "Reliability is the ability of the network to consistently perform its intended function accurately and dependably."],
        ],
      },
      {
        q: "Which is one of the additional requirements slide 45 lists for realistic edge AI deployments?",
        options: [
          ["All edge devices must use the same accelerator", false, "The opposite: the requirement is interoperability among devices with <em>different</em> accelerators."],
          ["Plug and play interoperability among edge devices embedding different AI accelerators", true, "Together with agnostic AI inference service discovery and provisioning, and combined computing- and networking-aware orchestration to meet QoS requirements."],
          ["Every request must be served by the cloud", false, "The slide is about making the edge cluster serve requests itself."],
          ["Orchestration should consider computing only", false, "The slide asks for combined computing- and networking-aware orchestration."],
        ],
      },
    ],
    provisioning: [
      {
        q: "Which information does slide 46 say is needed to decide which edge node should serve a request?",
        options: [
          ["Only the nodes' computation capabilities", false, "Computation is one half of the picture. A powerful node behind a slow link may still be the wrong choice."],
          ["Only the network latency", false, "Network latency is one half of the picture. The closest node may be overloaded."],
          ["The edge nodes' resources (computation capabilities) and the network performance (latency, bandwidth)", true, "Both groups are on the slide, and the figure shows nodes that differ in both: loads from 0% to 90%, network latencies of 38 ms and 47 ms."],
          ["The colour of the board", false, "Not a criterion."],
        ],
      },
      {
        q: "In the slide's figure one node has 50% load at 38 ms network latency and another has 30% load at 47 ms. Why can the better choice not be read off directly?",
        options: [
          ["Because one node is closer but busier and the other further but less loaded, so it depends on how load turns into processing time and on the QoS requirement", true, "The request's total latency is network plus queuing plus processing. Neither load nor network latency alone decides; the slide's question asks for the node that meets the device's QoS."],
          ["Because both numbers are identical", false, "They differ, and in opposite directions."],
          ["Because load never affects processing time", false, "A loaded node makes the request wait or run slower."],
          ["Because network latency does not count towards QoS", false, "It is the first term of the end-to-end latency."],
        ],
      },
    ],
    decomposition: [
      {
        q: "Slide 48: local inference takes 120 ms; offloading costs 25 ms communication, 10 ms queuing and 35 ms processing. If the network (communication) latency doubles, is offloading still advantageous?",
        options: [
          ["No: offloading now takes 140 ms", false, "That doubles the whole 70 ms. Only the communication part doubles: 50 + 10 + 35."],
          ["Yes: offloading takes 95 ms, still 25 ms less than local", true, "50 + 10 + 35 = 95 ms against 120 ms. The advantage shrinks from 50 ms to 25 ms but survives."],
          ["They are now exactly equal at 120 ms", false, "Equality would need 75 ms of communication, three times the original."],
          ["Yes: offloading still takes 70 ms", false, "70 ms was with 25 ms of communication. Doubling it adds 25 ms."],
        ],
      },
      {
        q: "With the same numbers, at what communication latency does offloading stop being faster than local inference?",
        options: [
          ["25 ms", false, "At 25 ms offloading takes 70 ms, far below 120 ms."],
          ["50 ms", false, "At 50 ms offloading takes 95 ms, still below 120 ms."],
          ["120 ms", false, "At 120 ms of communication the offloaded total would be 165 ms."],
          ["75 ms", true, "120 - 10 - 35 = 75 ms. Above that, communication plus queuing plus edge processing exceeds the 120 ms of local inference."],
        ],
      },
    ],
    solution: [
      {
        q: "Which three capabilities should the abstraction layer of slide 49 provide?",
        options: [
          ["Faster CPUs, larger memory and cheaper boards", false, "The layer is software; it does not change the hardware."],
          ["Encryption, compression and billing", false, "None of these is on the slide."],
          ["Model training, data labelling and data collection", false, "The layer manages inference services, not the creation of models."],
          ["Interoperability between different AI-enabled devices, platform-agnostic service discovery and provisioning, and seamless service orchestration with execution migration", true, "These answer the three practical requirements of slide 45 one by one."],
        ],
      },
      {
        q: "In the architecture figure, which module makes one model usable on boards with different accelerators?",
        options: [
          ["The health check monitor", false, "It watches the state of nodes and services; it does not change models."],
          ["The model converter, in AI model management", true, "AI model management contains a model converter, a model downloader and model storage. Conversion produces the format each board's accelerator needs (slide 30's three toolchains)."],
          ["The performance profiler", false, "It measures how the node performs; it is part of the provisioning agent."],
          ["The data plane", false, "The data plane carries the inference requests and results."],
        ],
      },
    ],
    testbed: [
      {
        q: "The testbed's emulated network latency has a mean of 13.405 ms and a standard deviation of 16.065 ms. What does a standard deviation larger than the mean tell you about a quantity that cannot be negative?",
        options: [
          ["The distribution is strongly skewed: mostly small values with a long tail of occasional large ones", true, "A symmetric spread of ±16 ms around 13 ms would need negative latencies. The slide itself notes \"high variability\"."],
          ["The measurements are wrong", false, "This is perfectly possible and common for delays."],
          ["Every request takes exactly 13.405 ms", false, "Then the standard deviation would be zero."],
          ["The latency is uniformly spread between 0 and 13 ms", false, "A uniform spread over that range would have a standard deviation of under 4 ms."],
        ],
      },
      {
        q: "What plays the role of the end devices in the testbed?",
        options: [
          ["A 5G base station", false, "5G-to-edge-server measurements are the basis of the emulated latency, but the end devices are Raspberry Pis."],
          ["The Coral Dev Board, Jetson Nano and UP Squared", false, "Those three form the edge AI cluster that serves the requests."],
          ["Four Raspberry Pi 3 Model B boards", true, "They send the inference requests to the edge AI cluster over a controlled wireless network."],
          ["Cloud virtual machines", false, "The testbed is built from physical boards."],
        ],
      },
    ],
    "node-selection": [
      {
        q: "In slides 51 and 52 the UP Squared and the Jetson Nano are both healthy. Why is the UP Squared chosen?",
        options: [
          ["Because it has more RAM", false, "It does have more RAM, but that is not the reason the slide gives."],
          ["Because of a better network latency with respect to the end device that forwarded the request", true, "Health first, then the network: among equally healthy nodes the one that is closer on the network wins."],
          ["Because VPUs are always faster than GPUs", false, "The slide makes no such claim; the choice is made on network latency."],
          ["Because the Jetson Nano was in warning", false, "The node in warning was the Coral Dev Board. The Jetson Nano was in pass."],
        ],
      },
      {
        q: "Why is the UP board's health later set to <em>critical</em>?",
        options: [
          ["The board crashed", false, "The board keeps running. Its status is about the service it promised."],
          ["The Consul agent was switched off", false, "The Consul agent is what detects the problem and reassigns the work."],
          ["Its accelerator overheated", false, "The slide names the network latency as the cause."],
          ["The QoS is not met anymore because the network latency increased", true, "Health here means \"can this node still deliver the service within the requested 150 ms\". When the path to it gets slower, the answer becomes no, and the detection is offloaded to another, healthier node."],
        ],
      },
    ],
    migration: [
      {
        q: "Under which conditions is the inference execution migrated to another edge node in slide 54?",
        options: [
          ["Only when the board loses power", false, "The slide's triggers are softer than a failure."],
          ["Every 10 seconds, regardless of state", false, "Migration is triggered by conditions, not by a timer."],
          ["As soon as the device gets too overloaded, or network latency increases", true, "Both a computing reason and a networking reason can trigger migration."],
          ["Whenever a new model is trained", false, "The same model (MobileNet-SSDv1) is used throughout."],
        ],
      },
      {
        q: "In the demo dashboard, what does the horizontal line in each node's bar chart show?",
        options: [
          ["The QoS requirement", true, "The bars are preprocessing, inference, network and total processing time. When the total rises above the QoS line, the node no longer meets the requirement and the service should migrate."],
          ["The model's accuracy", false, "The charts show times, not accuracy."],
          ["The board's temperature", false, "Not shown in those charts."],
          ["The battery level", false, "The boards are mains powered and no battery level is shown."],
        ],
      },
    ],
    "language-models": [
      {
        q: "Slide 60 says \"the edge is not an empty space\". What does it mean?",
        options: [
          ["Small, fast, predictable and reliable specialised models (YOLOv8, Whisper, ResNet-50, ...) already run there", true, "So the question is what role multi-modal LLMs play next to an existing ecosystem of highly specialised models."],
          ["There is no physical room for more devices", false, "It is about software, not floor space."],
          ["Edge devices are always fully loaded", false, "Load varies; the statement is about which models already live at the edge."],
          ["Language models already dominate edge deployments", false, "The slide lists detection, speech and OCR models, and asks what role MMLLMs could play."],
        ],
      },
      {
        q: "What does the plot on slide 60 show about running the same models on different devices?",
        options: [
          ["Accuracy drops sharply on slower devices", false, "The caption says accuracy is constant, as long as the model executes at all."],
          ["Latency is the same everywhere, accuracy varies", false, "Reversed."],
          ["While accuracy is constant (if the model executes), latency varies drastically across devices", true, "The same lesson as slide 33, on a logarithmic latency axis spanning several orders of magnitude."],
          ["Neither accuracy nor latency depends on the device", false, "Latency depends strongly on the device."],
        ],
      },
    ],
    "genai-orchestration": [
      {
        q: "Which of these is listed in the legend of slide 61 as something the orchestration of collaborating agents looks at?",
        options: [
          ["Screen resolution", false, "Not in the legend."],
          ["Programming language", false, "Not in the legend."],
          ["Battery brand", false, "Not in the legend."],
          ["Device load", true, "Together with task complexity, reasoning task and semantic pairing. Device load is drawn with traffic-light colours, like the node health of Part 4."],
        ],
      },
    ],
    "llm-automation": [
      {
        q: "Which four components does the \"embedded ML autopilot\" drive in the workflow of slide 62?",
        options: [
          ["Compiler, linker, debugger and profiler", false, "Those are classic toolchain parts, not the components named on the slide."],
          ["Data processor, model training, model converter and sketch generator", true, "From raw dataset to processed dataset, to a trained model, to a converted model (with and without quantisation), to a sketch ready for the end device."],
          ["Router, switch, firewall and gateway", false, "Network equipment is not part of this workflow."],
          ["Camera, microphone, accelerometer and thermometer", false, "Sensors produce the raw data but are not the framework's components."],
        ],
      },
      {
        q: "What is the idea behind \"automating embedded AI via LLMs\"?",
        options: [
          ["Running a large language model on the microcontroller in place of the small model", false, "The LLM is the tool that builds the pipeline, not the model deployed on the device."],
          ["Replacing the embedded device with a cloud service", false, "The output is a sketch that runs on the end device."],
          ["Letting large language models drive the steps of the embedded AI lifecycle, in an iterative loop with feedback", true, "The autopilot core engine uses LLMs to process data, train, convert and generate the device sketch, and improves iteratively. The paper titles (\"When the code autopilot breaks\", \"Autopilots need parachutes\") signal that it does not always work."],
          ["Removing the need for any training data", false, "The workflow starts from a raw dataset."],
        ],
      },
    ],
  };

  /* =====================================================================
     Helpers
     ===================================================================== */
  const sig = (v, d) => { const a = Math.abs(v); if (a === 0) return "0"; const p = Math.max(0, (d || 3) - 1 - Math.floor(Math.log10(a))); return v.toFixed(Math.min(p, 6)); };
  const ms = (v) => (Math.round(v * 10) / 10) + " ms";
  function verdictBox(view) { const v = h("div", { class: "verdict" }); view.append(v); return v; }
  function setVerdict(v, tone, html) { v.className = "verdict" + (tone ? " " + tone : ""); v.innerHTML = html; }
  function text(ctx, s, x, y, color, align, px, bold) {
    ctx.font = (bold ? "600 " : "") + (px || 11) + "px " + NES.css("--font");
    ctx.fillStyle = color || NES.css("--muted");
    ctx.textAlign = align || "left";
    ctx.textBaseline = "middle";
    ctx.fillText(s, x, y);
    ctx.textAlign = "left";
  }
  function line(ctx, x1, y1, x2, y2, color, lw, dash) {
    ctx.strokeStyle = color; ctx.lineWidth = lw || 1; ctx.setLineDash(dash || []);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
  }
  function fmtMoney(v) {
    if (v >= 1e9) return "$" + sig(v / 1e9, 3) + " billion";
    if (v >= 1e6) return "$" + sig(v / 1e6, 3) + " million";
    if (v >= 1e3) return "$" + sig(v / 1e3, 3) + " thousand";
    return "$" + sig(v, 3);
  }
  function fmtCount(v) {
    if (v >= 1e9) return sig(v / 1e9, 3) + " billion";
    if (v >= 1e6) return sig(v / 1e6, 3) + " million";
    if (v >= 1e3) return sig(v / 1e3, 3) + " thousand";
    return String(Math.round(v));
  }
  function fmtBytes(b) {
    if (b >= 1e12) return sig(b / 1e12, 3) + " TB";
    if (b >= 1e9) return sig(b / 1e9, 3) + " GB";
    if (b >= 1e6) return sig(b / 1e6, 3) + " MB";
    return sig(b / 1e3, 3) + " kB";
  }

  /* Stacked horizontal bars built from plain elements (responsive, theme-aware). */
  function barChart(parent, label) {
    const wrap = h("div", { class: "ax-bars", role: "img", "aria-label": label });
    parent.append(h("div", { class: "stage" }, [wrap]));
    return {
      /* rows: [{ name, segs: [[cls, value]], val, mark, sel }], max: scale maximum */
      set(rows, max) {
        wrap.innerHTML = "";
        rows.forEach((r) => {
          const track = h("div", { class: "ax-track" });
          r.segs.forEach(([cls, v]) => track.append(h("div", { class: "ax-seg " + cls, style: "width:" + Math.max(0, Math.min(100, (v / max) * 100)) + "%" })));
          if (r.mark != null && r.mark <= max) track.append(h("div", { class: "ax-mark", style: "left:" + (r.mark / max) * 100 + "%" }));
          wrap.append(h("div", { class: "ax-row" + (r.sel ? " sel" : "") }, [h("span", { class: "ax-name", html: r.name }), track, h("span", { class: "ax-val", html: r.val })]));
        });
      },
    };
  }
  function legend(parent, items) {
    parent.append(h("div", { class: "legend", html: items.map(([cls, label]) => `<span><i class="ax-sw ${cls}"></i>${label}</span>`).join("") }));
  }
  function buttonList(parent, label, items, onpick) {
    const wrap = h("div", { class: "ctl" });
    if (label) wrap.append(h("div", { class: "ctl-label" }, [h("span", { html: label })]));
    const box = h("div", { class: "ax-btns", role: "group", "aria-label": (label || "").replace(/<[^>]+>/g, "") });
    const btns = items.map(([key, text]) => {
      const b = h("button", { type: "button", class: "btn", html: text, "aria-pressed": "false", onclick: () => api.set(key) });
      box.append(b);
      return [key, b];
    });
    wrap.append(box);
    parent.append(wrap);
    const api = {
      value: null,
      set(key, silent) {
        api.value = key;
        btns.forEach(([k, b]) => b.setAttribute("aria-pressed", String(k === key)));
        if (!silent && onpick) onpick(key);
      },
      clear() { api.value = null; btns.forEach(([, b]) => b.setAttribute("aria-pressed", "false")); },
    };
    return api;
  }

  /* Generic sorter: classify scenarios into categories, one at a time. */
  function sorterLab(el, cfg) {
    const { controls, view } = NES.lab(el, { title: cfg.title, hint: cfg.hint });
    const stats = NES.stats(controls, [{ key: "n", label: "Progress" }, { key: "ok", label: "Right on first try" }]);
    const restart = h("button", { class: "btn", type: "button", text: "Start over" });
    controls.append(restart);
    const card = h("div", { class: "stage ax-sort" });
    const item = h("p", { class: "ax-sort-item" });
    const btns = cfg.choices.map(([key, label]) => h("button", { type: "button", class: "btn ax-choice", text: label, "data-k": key }));
    card.append(item, h("div", { class: "ax-choices ax-choices-" + cfg.choices.length }, btns));
    view.append(card);
    const verdict = verdictBox(view);
    const next = h("button", { type: "button", class: "btn", text: "Next" });
    view.append(next);
    let i = 0, right = 0, answered = false;
    function show() {
      const done = i >= cfg.items.length;
      item.textContent = done ? "All done." : cfg.items[i][0];
      btns.forEach((b) => { b.disabled = done; b.className = "btn ax-choice"; });
      next.style.display = "none";
      answered = false;
      stats.set("n", Math.min(i + 1, cfg.items.length) + " / " + cfg.items.length);
      stats.set("ok", String(right), done ? (right === cfg.items.length ? "good" : "warn") : "");
      if (done) setVerdict(verdict, right === cfg.items.length ? "good" : "warn", "<b>" + right + " of " + cfg.items.length + " right first time.</b> " + cfg.summary);
      else setVerdict(verdict, "", cfg.ask);
    }
    function pick(b) {
      if (i >= cfg.items.length) return;
      const [, ans, why] = cfg.items[i];
      const ok = b.dataset.k === ans;
      if (!answered && ok) right++;
      answered = true;
      b.classList.add(ok ? "right" : "wrong");
      setVerdict(verdict, ok ? "good" : "bad", "<b>" + (ok ? "Correct." : "Not quite.") + "</b> " + why);
      stats.set("ok", String(right));
      if (ok) { btns.forEach((x) => (x.disabled = true)); next.style.display = ""; }
    }
    btns.forEach((b) => b.addEventListener("click", () => pick(b)));
    next.addEventListener("click", () => { i++; show(); });
    restart.addEventListener("click", () => { i = 0; right = 0; show(); });
    show();
  }

  /* =====================================================================
     LAB: train once, infer many times
     ===================================================================== */
  function labInferMany(el) {
    const TRAIN = 4e6; /* the "4 million dollars for training GPT-3!" note on slide 9 */
    const { controls, view } = NES.lab(el, {
      title: "Train once, infer many times",
      hint: "The training bill is fixed at the slide's headline figure of 4 million dollars. The cost per request and the number of requests are illustrative values of ours, not from the slides. See how quickly the running inference bill catches up.",
    });
    const cost = NES.slider(controls, { label: "Cost per request", min: -2, max: 1, step: 0.05, value: -0.5, map: (x) => Math.pow(10, x), fmt: (v) => sig(v, 2) + " cents" });
    const rate = NES.slider(controls, { label: "Requests per day", min: 4, max: 8, step: 0.05, value: 7, map: (x) => Math.pow(10, x), fmt: (v) => fmtCount(v) });
    const chart = barChart(view, "Training cost compared with one year of inference cost");
    const stats = NES.stats(view, [{ key: "day", label: "Inference cost per day" }, { key: "even", label: "Inference bill equals training bill after" }, { key: "year", label: "Inference cost in one year" }]);
    const verdict = verdictBox(view);
    function update() {
      const perDay = (cost.value / 100) * rate.value, year = perDay * 365, days = TRAIN / perDay;
      const max = Math.max(TRAIN, year) * 1.05;
      chart.set([
        { name: "Training, once", segs: [["tech", TRAIN]], val: "$4 M" },
        { name: "Inference, 1 year", segs: [["net", year]], val: "$" + (year >= 1e6 ? sig(year / 1e6, 3) + " M" : sig(year / 1e3, 3) + " k") },
      ], max);
      stats.set("day", fmtMoney(perDay));
      stats.set("even", days < 1 ? "under a day" : days < 730 ? Math.round(days) + " days" : sig(days / 365, 3) + " years", days < 365 ? "warn" : "");
      stats.set("year", fmtMoney(year), year > TRAIN ? "warn" : "");
      setVerdict(verdict, year > TRAIN ? "warn" : "", year > TRAIN
        ? "<b>Within a year, inference costs " + sig(year / TRAIN, 2) + " times the training.</b> Training is paid once; every request pays again. This is why the efficiency of inference (energy, cost, throughput) matters so much for a deployed model."
        : "<b>At this low volume the training bill still dominates after a year.</b> Raise the requests per day: a service that is actually used multiplies its tiny per-request cost by an enormous count.");
    }
    cost.onchange = rate.onchange = update;
    update();
  }

  /* =====================================================================
     LAB: which metric?
     ===================================================================== */
  function labSortMetrics(el) {
    sorterLab(el, {
      title: "Which metric is this about?",
      hint: "Slide 9 lists six metrics for inference. Match each statement to the metric it describes.",
      ask: "Which of the six metrics does this statement describe?",
      choices: [["accuracy", "Accuracy"], ["throughput", "Throughput"], ["latency", "Latency"], ["size", "Model size"], ["energy", "Energy use"], ["cost", "Cost"]],
      items: [
        ["The door camera takes 0.3 s to recognise a face after you step in front of it.", "latency", "Time to get a prediction for a single example is latency."],
        ["The server classifies 2,000 images every second.", "throughput", "How many examples are classified in some amount of time is throughput."],
        ["The model file is 180 MB and does not fit in the phone's free memory.", "size", "Memory needed to store or transmit the model is model size."],
        ["Each prediction drains 0.14 J from the battery.", "energy", "Energy used to produce each prediction is energy use."],
        ["In the field the detector misses cyclists at night, which the test set did not contain.", "accuracy", "Inference accuracy is only close to test accuracy if the data come from the same distribution. Night scenes were a different distribution."],
        ["The monthly bill for the GPU instances is higher than the team's salaries.", "cost", "How much money it all costs is the cost metric."],
        ["The over-the-air update takes an hour because the new network has to be sent over a slow radio link.", "size", "Model size also decides how long the model takes to transmit."],
        ["A voice assistant must answer within 200 ms.", "latency", "A deadline for one answer is a latency requirement (slide 41)."],
      ],
      summary: "Accuracy, throughput, latency, model size, energy use and cost: six different questions about the same deployed model.",
    });
  }

  /* =====================================================================
     LAB: inference vs network throughput and latency
     ===================================================================== */
  function labBatch(el) {
    const { controls, view } = NES.lab(el, {
      title: "Two throughputs, two latencies",
      hint: "A camera uploads inputs over a link to a server that runs the model. The server's model time is 20 ms per batch plus 5 ms per input in the batch. All numbers here are illustrative values of ours, not from the slides.",
    });
    const g1 = NES.group(controls, "Inference (server)");
    const batch = NES.slider(g1, { label: "Batch size", min: 1, max: 32, step: 1, value: 1, fmt: (v) => v + (v === 1 ? " input" : " inputs") });
    const g2 = NES.group(controls, "Network (link)");
    const rateS = NES.slider(g2, { label: "Link rate", min: 1, max: 100, step: 1, value: 10, fmt: (v) => v + " Mbit/s" });
    const delay = NES.slider(g2, { label: "One-way delay", min: 1, max: 100, step: 1, value: 20, fmt: (v) => v + " ms" });
    const size = NES.seg(g2, { label: "Input size", options: [[50, "50 kB"], [200, "200 kB"], [1000, "1 MB"]], value: 200 });
    const stats = NES.stats(view, [
      { key: "il", label: "Inference latency" },
      { key: "it", label: "Inference throughput" },
      { key: "nl", label: "Network latency (upload + round trip)" },
      { key: "nt", label: "Network throughput" },
      { key: "el", label: "End-to-end latency" },
      { key: "et", label: "End-to-end throughput" },
    ]);
    const chart = barChart(view, "End-to-end latency split into network and inference");
    legend(view, [["net", "network"], ["inf", "inference"]]);
    const verdict = verdictBox(view);
    function update() {
      const b = batch.value, tBatch = 20 + 5 * b;
      const infThr = (b / tBatch) * 1000;
      const upload = (size.value * 8) / (rateS.value * 1000) * 1000; /* ms */
      const netLat = upload + 2 * delay.value;
      const netThr = (rateS.value * 1000) / (size.value * 8);
      const e2eLat = netLat + tBatch, e2eThr = Math.min(infThr, netThr);
      const netLimits = netThr < infThr;
      stats.set("il", ms(tBatch));
      stats.set("it", sig(infThr, 3) + " /s", netLimits ? "" : "warn");
      stats.set("nl", ms(netLat));
      stats.set("nt", sig(netThr, 3) + " /s", netLimits ? "warn" : "");
      stats.set("el", ms(e2eLat));
      stats.set("et", sig(e2eThr, 3) + " /s");
      chart.set([{ name: "One input", segs: [["net", netLat], ["inf", tBatch]], val: Math.round(e2eLat) + " ms" }], Math.max(e2eLat, 100) * 1.02);
      setVerdict(verdict, "", "<b>" + (netLimits ? "The network is the bottleneck" : "The model is the bottleneck") + ":</b> the link delivers " + sig(netThr, 3) + " inputs per second and the server can run " + sig(infThr, 3) + ". " +
        (b > 1 ? "Batching " + b + " inputs raised inference throughput but each input now takes " + ms(tBatch) + " of model time (and, not counted here, has to wait for the batch to fill). " : "") +
        (netLimits ? "A faster accelerator would change nothing here; " : "A faster link would change nothing here; ") + "that is why inference throughput and latency must not be confused with network throughput and latency.");
    }
    [batch, rateS, delay, size].forEach((c) => (c.onchange = update));
    update();
  }

  /* =====================================================================
     LAB: no free improvements
     ===================================================================== */
  const METRICS = ["Accuracy", "Throughput", "Latency", "Model size", "Energy per prediction", "Cost"];
  const TECH = {
    quant: { name: "Quantise to int8", fx: ["down", "up", "up", "up", "up", "up"], txt: ["slightly lower", "higher", "lower (better)", "about 4x smaller", "lower", "lower"], note: "Smaller and faster on almost every count, paid for with a little accuracy (Week 8). Some accelerators, such as the Edge TPU, require it." },
    big: { name: "Use a bigger model", fx: ["up", "down", "down", "down", "down", "down"], txt: ["higher", "lower", "higher (worse)", "larger", "higher", "higher"], note: "The one metric that improves is accuracy. Everything else pays for it." },
    batch: { name: "Batch the requests", fx: ["same", "up", "down", "same", "up", "up"], txt: ["unchanged", "higher", "higher (worse)", "unchanged", "lower", "lower"], note: "The hardware is used more efficiently, but every request waits for its batch. Good for offline work, bad for interactive use." },
    accel: { name: "Add an AI accelerator", fx: ["same", "up", "up", "same", "same", "down"], txt: ["unchanged", "higher", "lower (better)", "unchanged", "depends", "more hardware"], note: "Slide 34 shows why energy \"depends\": the Edge TPU needs 0.14 J per frame, the GPU 0.66 J, the plain CPU 0.55 J. And only the inference step speeds up (slide 32)." },
    cloud: { name: "Offload to the cloud", fx: ["up", "up", "same", "up", "same", "down"], txt: ["bigger model possible", "elastic", "depends on the network", "no longer limited by the device", "depends (radio vs compute)", "pay per use"], note: "The cloud removes the device's limits and adds the network's: latency, bandwidth, privacy and connectivity, the four drivers of edge computing (slide 15)." },
    prune: { name: "Prune the model", fx: ["down", "up", "up", "up", "up", "up"], txt: ["slightly lower", "higher", "lower (better)", "smaller", "lower", "lower"], note: "Removing weights or neurons that matter little (Week 8). Like quantisation: efficiency for a bit of accuracy." },
  };
  function labTradeoff(el) {
    const { controls, view } = NES.lab(el, {
      title: "No free improvements",
      hint: "Pick a technique and see which of the six metrics typically get better and which get worse. The directions are general rules of thumb of ours, not values from the slides; real results depend on the model and the hardware.",
    });
    const grid = h("div", { class: "ax-fx" });
    view.append(grid);
    const verdict = verdictBox(view);
    function show(key) {
      const t = TECH[key];
      grid.innerHTML = "";
      METRICS.forEach((m, i) => {
        const fx = t.fx[i];
        grid.append(h("div", { class: "ax-fx-item " + fx }, [h("b", { text: m }), h("span", { text: (fx === "up" ? "▲ " : fx === "down" ? "▼ " : "● ") + t.txt[i] })]));
      });
      const up = t.fx.filter((x) => x === "up").length, down = t.fx.filter((x) => x === "down").length;
      setVerdict(verdict, "", "<b>" + t.name + ": " + up + " better, " + down + " worse.</b> " + t.note + " ▲ means the metric improves, ▼ that it gets worse.");
    }
    const list = buttonList(controls, "Technique", Object.keys(TECH).map((k) => [k, TECH[k].name]), show);
    list.set("quant");
  }

  /* =====================================================================
     LAB: which edge driver?
     ===================================================================== */
  function labSortDrivers(el) {
    sorterLab(el, {
      title: "Which driver pushes this to the edge?",
      hint: "Slide 15 names four main drivers of edge computing. Pick the one that fits each scenario best.",
      ask: "Which driver is the main reason to process this at the edge?",
      choices: [["latency", "Latency"], ["bandwidth", "Bandwidth"], ["privacy", "Privacy / security"], ["connectivity", "Connectivity"]],
      items: [
        ["A robot arm must stop within a few milliseconds when a hand enters its workspace.", "latency", "Processing close to where the data originates avoids the round-trip time to the cloud."],
        ["Two hundred cameras in a warehouse would each need to upload full video all day.", "bandwidth", "Processing at the edge optimises communication to and from the cloud: only results or interesting clips are sent."],
        ["A hospital's patient monitor analyses heart signals that must not leave the ward.", "privacy", "Sensitive data stays local."],
        ["A ship's engine monitoring must keep working in the middle of the ocean with no link to shore.", "connectivity", "Continued processing despite lack of connectivity to the cloud."],
        ["A smart speaker should not send everything said in the living room to a server.", "privacy", "Sensitive data stays local: only what follows the wake word needs to leave the home."],
        ["An augmented-reality headset must redraw its overlay before the user notices a lag.", "latency", "A cloud round trip would be felt immediately. The computation has to be near the user."],
        ["A vibration sensor samples 10,000 times a second but only one reading a minute matters.", "bandwidth", "Reducing the data at the edge spares the link from carrying raw samples nobody needs."],
        ["A rural weather station loses its mobile signal in every storm, exactly when it is needed.", "connectivity", "Local processing lets it continue when the cloud is unreachable."],
      ],
      summary: "Latency, bandwidth, privacy / security and connectivity: the four reasons on slide 15 for moving computation towards the data.",
    });
  }

  /* =====================================================================
     LAB: levels of edge intelligence
     ===================================================================== */
  const LEVELS = [
    { name: "Cloud intelligence", sub: "Training and inference on the cloud", train: [1, 0, 0], inf: [1, 0, 0], off: 100, txt: "The base of the pyramid. The device only collects data and sends all of it to the cloud." },
    { name: "Level 1: cloud-edge co-inference", sub: "Training on the cloud", train: [1, 0, 0], inf: [1, 1, 0], off: 80, txt: "The model is trained in the cloud. Inference is shared between edge and cloud, for example the first layers at the edge and the rest in the cloud (slide 21)." },
    { name: "Level 2: in-edge co-inference", sub: "Training on the cloud", train: [1, 0, 0], inf: [0, 1, 1], off: 60, txt: "The model is trained in the cloud. Inference stays within the network edge: edge nodes and nearby devices cooperate, and no input data goes to the cloud." },
    { name: "Level 3: on-device inference", sub: "Training on the cloud", train: [1, 0, 0], inf: [0, 0, 1], off: 40, txt: "The model is trained in the cloud and runs entirely on the device. This is the TinyML of Week 8." },
    { name: "Level 4: cloud-edge co-training", sub: "Training starts to leave the cloud", train: [1, 1, 0], inf: [1, 1, 0], off: 30, txt: "Both training and inference are shared between cloud and edge." },
    { name: "Level 5: all in-edge", sub: "Nothing in the cloud", train: [0, 1, 1], inf: [0, 1, 1], off: 15, txt: "Both training and inference happen within the network edge." },
    { name: "Level 6: all on-device", sub: "Everything on the device", train: [0, 0, 1], inf: [0, 0, 1], off: 0, txt: "The top of the pyramid. The device trains and infers on its own data and offloads nothing." },
  ];
  function labLevels(el) {
    const { controls, view } = NES.lab(el, {
      title: "Climb the pyramid",
      hint: "Move through the levels of slide 16. The level names are from the slide. The one-line descriptions and the split over cloud, edge and device follow the cited paper as we understand it, and the offloading bar is qualitative.",
    });
    const lvl = NES.slider(controls, { label: "Level", min: 0, max: 6, step: 1, value: 3, fmt: (v) => (v === 0 ? "base" : String(v)) });
    const card = h("div", { class: "stage ax-level" });
    view.append(card);
    const chart = barChart(view, "Amount or path length of data offloading");
    const verdict = verdictBox(view);
    const TIERS = ["Cloud", "Edge", "Device"];
    function row(title, flags) {
      return h("div", { class: "ax-where" }, flags.map((f, i) => h("div", { class: "ax-tier" + (f ? " on" : "") }, [h("b", { text: TIERS[i] }), h("span", { text: f ? title : "not here" })])));
    }
    function update() {
      const L = LEVELS[lvl.value];
      card.innerHTML = "";
      card.append(h("h4", { text: L.name }), h("p", { text: L.txt }), row("training", L.train), row("inference", L.inf));
      chart.set([{ name: "Data offloading", segs: [["tech", L.off]], val: L.off === 0 ? "none" : L.off === 100 ? "all" : "less" }], 100);
      setVerdict(verdict, "", lvl.value >= 1 && lvl.value <= 3
        ? "<b>Levels 1 to 3: \"training on the cloud\".</b> Only the inference moves towards the device. Each step up reduces the amount of data offloaded, or shortens its path."
        : lvl.value === 0 ? "<b>Cloud intelligence.</b> Everything depends on the network path to the cloud: the situation of slides 13 and 14."
        : "<b>Levels 4 to 6: training moves too.</b> At level 6 the device needs nobody, but it must also learn with its own tiny resources.");
    }
    lvl.onchange = update;
    update();
  }

  /* =====================================================================
     LAB: stream everything, or infer at the source
     ===================================================================== */
  function labSourceFilter(el) {
    const { controls, view } = NES.lab(el, {
      title: "Stream everything, or decide at the source?",
      hint: "The slide's surveillance camera: \"don't want to stream the video to the cloud, especially if most of it is not interesting\". The bitrate and the interesting share are illustrative values of ours.",
    });
    const rate = NES.slider(controls, { label: "Video bitrate", min: 0.5, max: 8, step: 0.5, value: 2, fmt: (v) => v + " Mbit/s" });
    const share = NES.slider(controls, { label: "Share of video that is interesting", min: 0, max: 100, step: 1, value: 5, fmt: (v) => v + " %" });
    const chart = barChart(view, "Data sent per day with and without inference at the source");
    const stats = NES.stats(view, [{ key: "all", label: "Stream everything, per day" }, { key: "src", label: "Infer at the source, per day" }, { key: "save", label: "Data not sent" }, { key: "radio", label: "Share of time the radio is busy" }]);
    const verdict = verdictBox(view);
    function update() {
      const all = (rate.value * 1e6 / 8) * 86400, src = all * share.value / 100;
      chart.set([
        { name: "Stream all", segs: [["net", all]], val: fmtBytes(all) },
        { name: "At the source", segs: [["ok", src]], val: fmtBytes(src) },
      ], all);
      stats.set("all", fmtBytes(all));
      stats.set("src", fmtBytes(src), share.value <= 20 ? "good" : "");
      stats.set("save", (100 - share.value) + " %", share.value <= 20 ? "good" : share.value >= 80 ? "warn" : "");
      stats.set("radio", share.value + " %");
      setVerdict(verdict, share.value >= 80 ? "warn" : "", share.value >= 80
        ? "<b>Almost everything is interesting.</b> Inference at the source saves little bandwidth here; the model costs energy without sparing the radio much."
        : "<b>" + (100 - share.value) + " % of the video never leaves the camera.</b> The on-sensor model must itself be cheap enough: \"energy use is very important here\". The saving on the radio only pays off if the inference costs less energy than the transmissions it avoids.");
    }
    rate.onchange = share.onchange = update;
    update();
  }

  /* =====================================================================
     LAB: which offloading pattern?
     ===================================================================== */
  function labSortOffload(el) {
    sorterLab(el, {
      title: "Which offloading pattern?",
      hint: "The figure on slide 22 names four patterns: device to cloud (D2C), device to edge server (D2E), device to device (D2D) and hybrid.",
      ask: "Which offloading pattern does this describe?",
      choices: [["d2c", "D2C"], ["d2e", "D2E"], ["d2d", "D2D"], ["hybrid", "Hybrid"]],
      items: [
        ["A doorbell camera sends each frame straight to a data-centre service for face recognition.", "d2c", "Device to cloud: the device hands the work directly to a cloud server."],
        ["A drone sends frames to a small server mounted in the nearby base station.", "d2e", "Device to edge: the helper is an edge server close to the device."],
        ["A smartwatch lets the phone in your pocket run its activity model.", "d2d", "Device to device: a peer device nearby does the work. Slide 17's watch and phone show this."],
        ["A headset runs the first layers itself, an edge server the middle ones, and the cloud the rest.", "hybrid", "Hybrid: device, edge and cloud all take part."],
        ["Sensor nodes in a field share one node's spare compute when another is overloaded.", "d2d", "Device to device: peers help each other without a server."],
        ["A factory camera uses the gateway PC in the same hall for defect detection.", "d2e", "Device to edge: the gateway is an edge server on the local network."],
      ],
      summary: "D2C, D2E, D2D and hybrid differ in who helps the device. Each trades the device's compute against communication over a different path.",
    });
  }

  /* =====================================================================
     LAB: the inference pipeline and what an accelerator can do
     ===================================================================== */
  function labPipeline(el) {
    const PRE = 15, INF = 85, POST = 10; /* slide 33, CPU-only row */
    const { controls, view } = NES.lab(el, {
      title: "Speed up only the inference step",
      hint: "Start from slide 33's CPU-only frame: 15 ms preprocessing, 85 ms inference, 10 ms postprocessing. An accelerator speeds up the inference step only, and moving data to it may add overhead. The defaults reproduce the slide's GPU row.",
    });
    const speed = NES.slider(controls, { label: "Inference speed-up", min: 1, max: 20, step: 0.25, value: 4.25, fmt: (v) => "×" + v });
    const over = NES.slider(controls, { label: "Extra data-transfer overhead", min: 0, max: 30, step: 1, value: 10, fmt: (v) => v + " ms" });
    const chart = barChart(view, "Frame time on the CPU and with an accelerator");
    legend(view, [["pre", "preprocess"], ["xfer", "transfer overhead"], ["inf", "inference"], ["post", "postprocess"]]);
    const stats = NES.stats(view, [{ key: "tot", label: "End-to-end time" }, { key: "e2e", label: "End-to-end speed-up" }, { key: "floor", label: "Floor (inference at 0 ms)" }, { key: "share", label: "Share spent in inference" }]);
    const verdict = verdictBox(view);
    function update() {
      const inf = INF / speed.value, total = PRE + over.value + inf + POST, base = PRE + INF + POST, floor = PRE + over.value + POST;
      chart.set([
        { name: "CPU-only", segs: [["pre", PRE], ["inf", INF], ["post", POST]], val: base + " ms" },
        { name: "Accel.", segs: [["pre", PRE], ["xfer", over.value], ["inf", inf], ["post", POST]], val: ms(total) },
      ], Math.max(base, total) * 1.02);
      const e2e = base / total;
      stats.set("tot", ms(total), total < base ? "good" : "bad");
      stats.set("e2e", "×" + sig(e2e, 3), e2e >= 1 ? "" : "bad");
      stats.set("floor", floor + " ms");
      stats.set("share", Math.round((inf / total) * 100) + " %");
      const isGpu = speed.value === 4.25 && over.value === 10;
      if (total >= base) setVerdict(verdict, "bad", "<b>The accelerated frame is not faster than the CPU-only one.</b> The transfer overhead eats the whole gain: \"a faster accelerator does not necessarily guarantee lower end-to-end inference latency\".");
      else setVerdict(verdict, "", "<b>Inference is ×" + speed.value + " faster, the frame only ×" + sig(e2e, 3) + ".</b> " + (isGpu ? "This is the slide's GPU row: 25 ms preprocessing (15 ms plus 10 ms we attribute to transfers), 20 ms inference, 10 ms postprocessing, 55 ms in total. " : "") +
        "However fast the accelerator, the frame cannot drop below " + floor + " ms, because preprocessing and postprocessing still run on the CPU. Inference now takes " + Math.round((inf / total) * 100) + " % of the frame.");
    }
    speed.onchange = over.onchange = update;
    update();
  }

  /* =====================================================================
     LAB: same model, three devices
     ===================================================================== */
  const DEV = [
    { key: "cpu", name: "CPU-only", pre: 15, inf: 85, post: 10, p: 5 },
    { key: "gpu", name: "GPU", pre: 25, inf: 20, post: 10, p: 12 },
    { key: "tpu", name: "Edge TPU", pre: 15, inf: 12, post: 8, p: 4 },
  ];
  const total = (d) => d.pre + d.inf + d.post;
  function labDevices(el) {
    const { controls, view } = NES.lab(el, {
      title: "Which devices keep up with the camera?",
      hint: "Slide 33's three devices (illustrative values from the slide). Set the frame rate the application needs; a device keeps up if one frame is finished before the next arrives. The marker shows the time available per frame.",
    });
    const fps = NES.slider(controls, { label: "Required frame rate", min: 1, max: 40, step: 1, value: 15, fmt: (v) => v + " fps" });
    const pick = NES.seg(controls, { label: "Inspect", options: DEV.map((d) => [d.key, d.name]), value: "gpu" });
    const chart = barChart(view, "Frame time per device against the frame period");
    legend(view, [["pre", "preprocess"], ["inf", "inference"], ["post", "postprocess"]]);
    const stats = NES.stats(view, [{ key: "tot", label: "Time per frame" }, { key: "max", label: "Maximum frame rate" }, { key: "share", label: "Share spent in inference" }, { key: "big", label: "Largest part" }]);
    const verdict = verdictBox(view);
    function update() {
      const period = 1000 / fps.value;
      chart.set(DEV.map((d) => ({ name: d.name, segs: [["pre", d.pre], ["inf", d.inf], ["post", d.post]], val: total(d) + " ms", mark: period, sel: d.key === pick.value })), 125);
      const d = DEV.find((x) => x.key === pick.value), t = total(d);
      const parts = [["preprocess", d.pre], ["inference", d.inf], ["postprocess", d.post]].sort((a, b) => b[1] - a[1]);
      stats.set("tot", t + " ms", t <= period ? "good" : "bad");
      stats.set("max", sig(1000 / t, 3) + " fps");
      stats.set("share", Math.round((d.inf / t) * 100) + " %");
      stats.set("big", parts[0][0] + " (" + parts[0][1] + " ms)");
      const ok = DEV.filter((x) => total(x) <= period).map((x) => x.name);
      setVerdict(verdict, ok.length === 3 ? "good" : ok.length ? "warn" : "bad", "<b>At " + fps.value + " fps there are " + sig(period, 3) + " ms per frame.</b> " +
        (ok.length === 3 ? "All three devices keep up." : ok.length ? "Only " + ok.join(" and ") + (ok.length === 1 ? " keeps" : " keep") + " up." : "None of the three keeps up: frames must be skipped, or the work offloaded.") +
        " On the " + d.name + " device the largest part is " + (parts[0][0] === "inference" ? "inference" : parts[0][0] + "ing") + (d.key === "cpu" ? ": this is the device an accelerator helps most." : ", not inference: the accelerator has moved the bottleneck to the CPU side (slide 32)."));
    }
    fps.onchange = pick.onchange = update;
    update();
  }

  /* =====================================================================
     LAB: energy per frame and the choice of device
     ===================================================================== */
  function labEnergy(el) {
    const { controls, view } = NES.lab(el, {
      title: "Which device would you choose?",
      hint: "E<sub>frame</sub> = P<sub>avg</sub> × T<sub>frame</sub> with the latencies of slide 33. The powers start at the slide's values (illustrative); change them and pick one of the slide's three applications. The battery of 10 Wh is an illustrative value of ours.",
    });
    const app = NES.seg(controls, { label: "Application", options: [["lat", "Latency"], ["bat", "Battery"], ["cost", "Cost"]], value: "bat" });
    const g = NES.group(controls, "Average power");
    const pw = DEV.map((d) => NES.slider(g, { label: d.name, min: 1, max: 20, step: 0.5, value: d.p, fmt: (v) => v + " W" }));
    const reset = h("button", { class: "btn", type: "button", text: "Slide values" });
    controls.append(reset);
    const chart = barChart(view, "Energy per frame for the three devices");
    const stats = NES.stats(view, DEV.map((d) => ({ key: d.key, label: d.name + ": frames per 10 Wh" })));
    const verdict = verdictBox(view);
    function update() {
      const E = DEV.map((d, i) => pw[i].value * total(d) / 1000);
      const best = E.indexOf(Math.min.apply(null, E)), worst = E.indexOf(Math.max.apply(null, E));
      const fastest = 2; /* Edge TPU, 35 ms */
      const choice = app.value === "lat" ? fastest : app.value === "bat" ? best : 0;
      chart.set(DEV.map((d, i) => ({ name: d.name, segs: [[i === best ? "ok" : i === worst ? "bad" : "warn", E[i]]], val: sig(E[i], 2) + " J", sel: i === choice })), Math.max.apply(null, E) * 1.05);
      DEV.forEach((d, i) => stats.set(d.key, fmtCount(36000 / E[i]), i === best ? "good" : i === worst ? "bad" : ""));
      const slide = DEV.every((d, i) => pw[i].value === d.p);
      if (app.value === "lat") setVerdict(verdict, "", "<b>Latency-sensitive: the Edge TPU.</b> It has the lowest total latency (35 ms, against 55 ms and 110 ms). Power does not enter this choice, so the sliders do not change it.");
      else if (app.value === "bat") setVerdict(verdict, "", "<b>Battery-powered: the " + DEV[best].name + " device,</b> with the lowest energy per frame (" + sig(E[best], 2) + " J)." +
        (slide ? " With the slide's values the GPU is the worst choice (0.66 J) although it is twice as fast as the CPU-only device (0.55 J): it draws 12 W against 5 W. Faster is not the same as more efficient." : " Energy is power times time, so a device wins either by drawing little or by finishing quickly."));
      else setVerdict(verdict, "warn", "<b>Minimising hardware cost: the slide gives no prices.</b> Its table cannot settle this one. The CPU-only device is the natural candidate because it needs no accelerator, provided 110 ms per frame (about 9 fps) is acceptable. Cost is a sixth metric that the latency and energy columns say nothing about.");
    }
    app.onchange = update;
    pw.forEach((s) => (s.onchange = update));
    reset.addEventListener("click", () => { DEV.forEach((d, i) => pw[i].set(d.p)); update(); });
    update();
  }

  /* =====================================================================
     LAB: end-to-end latency budget
     ===================================================================== */
  function labBudget(el) {
    const { controls, view } = NES.lab(el, {
      title: "Spend a latency budget",
      hint: "T<sub>total</sub> = T<sub>network</sub> + T<sub>queue</sub> + T<sub>preprocess</sub> + T<sub>inference</sub> + T<sub>postprocess</sub>. The defaults combine slide 48's communication and queuing (25 ms, 10 ms) with slide 33's Edge TPU row (15, 12, 8 ms). The two deadlines are the slide's examples.",
    });
    const dl = NES.seg(controls, { label: "Deadline", options: [[200, "200 ms (voice assistant)"], [10, "10 ms (autonomous driving)"]], value: 200 });
    const parts = [
      ["net", "T<sub>network</sub>", 0, 150, 25],
      ["queue", "T<sub>queue</sub>", 0, 60, 10],
      ["pre", "T<sub>preprocess</sub>", 0, 40, 15],
      ["inf", "T<sub>inference</sub>", 0, 120, 12],
      ["post", "T<sub>postprocess</sub>", 0, 30, 8],
    ].map(([cls, label, min, max, value]) => ({ cls, name: label.replace(/<[^>]+>/g, "").replace("T", ""), s: NES.slider(controls, { label, min, max, step: 1, value, fmt: (v) => v + " ms" }) }));
    const chart = barChart(view, "End-to-end latency against the deadline");
    legend(view, [["net", "network"], ["queue", "queue"], ["pre", "preprocess"], ["inf", "inference"], ["post", "postprocess"]]);
    const stats = NES.stats(view, [{ key: "tot", label: "T<sub>total</sub>" }, { key: "margin", label: "Margin to the deadline" }, { key: "big", label: "Largest component" }, { key: "comm", label: "Communication share" }]);
    const verdict = verdictBox(view);
    function update() {
      const vals = parts.map((p) => p.s.value), tot = vals.reduce((a, b) => a + b, 0), d = dl.value;
      chart.set([{ name: "One request", segs: parts.map((p, i) => [p.cls, vals[i]]), val: tot + " ms", mark: d }], Math.max(tot, d) * 1.08);
      const bi = vals.indexOf(Math.max.apply(null, vals));
      stats.set("tot", tot + " ms", tot <= d ? "good" : "bad");
      stats.set("margin", (d - tot >= 0 ? "+" : "") + (d - tot) + " ms", tot <= d ? "good" : "bad");
      stats.set("big", tot ? parts[bi].name + " (" + vals[bi] + " ms)" : "none");
      stats.set("comm", tot ? Math.round(((vals[0] + vals[1]) / tot) * 100) + " %" : "0 %");
      if (tot <= d) setVerdict(verdict, "good", "<b>" + tot + " ms meets the " + d + " ms deadline</b> with " + (d - tot) + " ms to spare. Remember that the network term is not a constant (slide 50): the margin has to absorb its swings.");
      else if (d === 10) setVerdict(verdict, "bad", "<b>" + tot + " ms against a 10 ms deadline.</b> With these budgets an offloaded request has no chance: the network and queue terms alone can exceed 10 ms. Requirements this strict push inference onto the device or onto an edge node within a few milliseconds.");
      else setVerdict(verdict, "bad", "<b>" + tot + " ms misses the " + d + " ms deadline by " + (tot - d) + " ms.</b> The largest term is " + parts[bi].name + ": that is where to look first (a closer node, a less loaded node, or a faster accelerator, depending on which term it is).");
    }
    dl.onchange = update;
    parts.forEach((p) => (p.s.onchange = update));
    update();
  }

  /* =====================================================================
     LAB: local inference or edge offloading (slide 48)
     ===================================================================== */
  function labBreakeven(el) {
    const { controls, view } = NES.lab(el, {
      title: "Would offloading still be advantageous?",
      hint: "Slide 48's decomposition (illustrative values from the slide). Change the communication latency, or press the button that answers the slide's question.",
    });
    const comm = NES.slider(controls, { label: "Communication", min: 0, max: 150, step: 1, value: 25, fmt: (v) => v + " ms" });
    const queue = NES.slider(controls, { label: "Queuing", min: 0, max: 60, step: 1, value: 10, fmt: (v) => v + " ms" });
    const edge = NES.slider(controls, { label: "Edge processing", min: 5, max: 120, step: 1, value: 35, fmt: (v) => v + " ms" });
    const local = NES.slider(controls, { label: "Local processing", min: 20, max: 300, step: 5, value: 120, fmt: (v) => v + " ms" });
    const b1 = h("button", { class: "btn", type: "button", text: "Slide values" });
    const b2 = h("button", { class: "btn", type: "button", text: "Double the network latency" });
    controls.append(h("div", { class: "ax-btns" }, [b1, b2]));
    const chart = barChart(view, "Local inference compared with edge offloading");
    legend(view, [["net", "communication"], ["queue", "queuing"], ["inf", "processing (including inference)"]]);
    const stats = NES.stats(view, [{ key: "loc", label: "Local inference" }, { key: "off", label: "Edge offloading" }, { key: "adv", label: "Advantage of offloading" }, { key: "be", label: "Break-even communication" }]);
    const verdict = verdictBox(view);
    function update() {
      const off = comm.value + queue.value + edge.value, loc = local.value, be = loc - queue.value - edge.value;
      chart.set([
        { name: "Local", segs: [["inf", loc]], val: loc + " ms", sel: loc <= off },
        { name: "Offload", segs: [["net", comm.value], ["queue", queue.value], ["inf", edge.value]], val: off + " ms", sel: off < loc },
      ], Math.max(loc, off) * 1.03);
      stats.set("loc", loc + " ms");
      stats.set("off", off + " ms", off < loc ? "good" : "bad");
      stats.set("adv", (loc - off > 0 ? "+" : "") + (loc - off) + " ms", loc - off > 0 ? "good" : "bad");
      stats.set("be", be > 0 ? be + " ms" : "never");
      const slideDoubled = comm.value === 50 && queue.value === 10 && edge.value === 35 && loc === 120;
      if (be <= 0) setVerdict(verdict, "bad", "<b>Offloading cannot win here.</b> Queuing plus edge processing already take as long as local inference, before a single bit is sent.");
      else if (off < loc) setVerdict(verdict, "good", "<b>Offloading is faster by " + (loc - off) + " ms</b> (" + comm.value + " + " + queue.value + " + " + edge.value + " = " + off + " ms against " + loc + " ms). " +
        (slideDoubled ? "This is the slide's question: with the network latency doubled from 25 ms to 50 ms, offloading is still advantageous, by 25 ms. " : "") +
        "It stays ahead until communication reaches " + be + " ms.");
      else setVerdict(verdict, "bad", "<b>Local inference is " + (off === loc ? "just as fast" : "faster by " + (off - loc) + " ms") + ".</b> Communication has passed the break-even of " + be + " ms: the time saved on the faster edge node is spent on the way there and back.");
    }
    [comm, queue, edge, local].forEach((c) => (c.onchange = update));
    b1.addEventListener("click", () => { comm.set(25); queue.set(10); edge.set(35); local.set(120); update(); });
    b2.addEventListener("click", () => { comm.set(Math.min(150, comm.value * 2)); update(); });
    update();
  }

  /* =====================================================================
     LAB: a heavy-tailed network latency (slide 50)
     ===================================================================== */
  function labHeavyTail(el) {
    const MEAN = 13.405, SD = 16.065; /* slide 50 */
    const s2 = Math.log(1 + (SD * SD) / (MEAN * MEAN)), sg = Math.sqrt(s2), mu = Math.log(MEAN) - s2 / 2;
    const { controls, view } = NES.lab(el, {
      title: "Why the average network latency misleads",
      hint: "2,000 simulated requests with the slide's mean (13.405 ms) and standard deviation (16.065 ms). The slide's best fit is a stable distribution; this lab uses a log-normal with the same mean and spread as a stand-in, so the shape is illustrative.",
    });
    const budget = NES.slider(controls, { label: "Network budget per request", min: 5, max: 120, step: 1, value: 14, fmt: (v) => v + " ms" });
    const again = h("button", { class: "btn", type: "button", text: "New sample" });
    controls.append(again);
    const cv = h("canvas", { style: "height:230px", "aria-label": "Histogram of simulated network latencies" });
    view.append(h("div", { class: "stage" }, [cv]));
    view.append(h("div", { class: "legend", html: '<span><i style="background:var(--tech)"></i>mean</span><span><i style="background:var(--ok)"></i>median</span><span><i style="background:var(--bad)"></i>budget</span>' }));
    const stats = NES.stats(view, [{ key: "mean", label: "Sample mean" }, { key: "sd", label: "Standard deviation" }, { key: "med", label: "Median" }, { key: "p95", label: "95th percentile" }, { key: "p99", label: "99th percentile" }, { key: "late", label: "Requests over budget" }]);
    const verdict = verdictBox(view);
    let seed = 11, data = [], sorted = [];
    function sample() {
      const rand = NES.rng(seed);
      data = [];
      for (let i = 0; i < 2000; i++) data.push(Math.exp(mu + sg * NES.gauss(rand)));
      sorted = data.slice().sort((a, b) => a - b);
    }
    const q = (p) => sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))];
    const draw = NES.canvas(cv, (ctx, w, hh) => {
      const padL = 34, padR = 8, padT = 10, padB = 24, maxX = 100, bins = 50, bw = maxX / bins;
      const counts = new Array(bins).fill(0);
      let over = 0;
      data.forEach((v) => { if (v >= maxX) over++; else counts[Math.floor(v / bw)]++; });
      const top = Math.max.apply(null, counts);
      const X = (v) => padL + (v / maxX) * (w - padL - padR), Y = (c) => padT + (1 - c / top) * (hh - padT - padB);
      for (let v = 0; v <= maxX; v += 20) { line(ctx, X(v), hh - padB, X(v), hh - padB + 4, NES.css("--muted")); text(ctx, v + (v === maxX ? " ms" : ""), X(v), hh - 10, NES.css("--muted"), v === maxX ? "right" : "center", 10); }
      line(ctx, padL, hh - padB, w - padR, hh - padB, NES.css("--line-2"), 1);
      text(ctx, "requests", 2, padT + 4, NES.css("--muted"), "left", 10);
      counts.forEach((c, i) => {
        ctx.fillStyle = NES.css(i * bw >= budget.value ? "--bad" : "--tech");
        ctx.globalAlpha = i * bw >= budget.value ? 0.55 : 0.4;
        ctx.fillRect(X(i * bw) + 0.5, Y(c), Math.max(1, X(bw) - X(0) - 1), hh - padB - Y(c));
      });
      ctx.globalAlpha = 1;
      const mean = data.reduce((a, b) => a + b, 0) / data.length;
      [[mean, "--tech"], [q(0.5), "--ok"], [budget.value, "--bad"]].forEach(([v, c]) => { if (v <= maxX) line(ctx, X(v), padT, X(v), hh - padB, NES.css(c), 2, c === "--bad" ? [5, 3] : []); });
      if (over) text(ctx, over + " beyond 100 ms", w - padR, padT + 4, NES.css("--bad"), "right", 10);
    });
    function update() {
      const n = data.length, mean = data.reduce((a, b) => a + b, 0) / n;
      const sd = Math.sqrt(data.reduce((a, b) => a + (b - mean) * (b - mean), 0) / n);
      const late = data.filter((v) => v > budget.value).length / n * 100;
      stats.set("mean", sig(mean, 3) + " ms");
      stats.set("sd", sig(sd, 3) + " ms");
      stats.set("med", sig(q(0.5), 3) + " ms");
      stats.set("p95", sig(q(0.95), 3) + " ms");
      stats.set("p99", sig(q(0.99), 3) + " ms");
      stats.set("late", sig(late, 2) + " %", late < 1 ? "good" : late < 10 ? "warn" : "bad");
      setVerdict(verdict, late < 1 ? "good" : late < 10 ? "warn" : "bad", "<b>" + sig(late, 2) + " % of the requests take longer than " + budget.value + " ms on the network.</b> " +
        (budget.value >= 12 && budget.value <= 15 ? "A budget set near the mean looks safe \"on average\", yet roughly three requests in ten break it. Half of all requests are faster than " + sig(q(0.5), 2) + " ms, and a few slow ones pull the mean up. " : "") +
        "To be late less than 1 % of the time the budget must cover the 99th percentile, about " + sig(q(0.99), 2) + " ms: several times the mean. This is the \"high variability\" on the slide.");
      draw();
    }
    budget.onchange = update;
    again.addEventListener("click", () => { seed += 7; sample(); update(); });
    sample();
    update();
  }

  /* =====================================================================
     LAB: edge node selection, health and migration (slides 51 to 54)
     ===================================================================== */
  function labSelection(el) {
    const QOS = 150;
    const NODES = [
      { key: "coral", name: "Coral Dev Board (TPU)", base: 35 },
      { key: "jetson", name: "Jetson Nano (GPU)", base: 55 },
      { key: "up", name: "UP Squared (VPU)", base: 60 },
    ];
    const SCEN = {
      a: { load: [80, 20, 20], net: [20, 40, 15], msg: "Slides 51 and 52: the request arrives." },
      b: { load: [80, 20, 20], net: [20, 40, 110], msg: "Slide 53: the network latency to the UP Squared increases." },
      c: { load: [20, 20, 20], net: [10, 40, 60], msg: "Slide 54, step 1: the Coral Dev Board serves the video." },
      d: { load: [100, 20, 20], net: [10, 40, 60], msg: "Slide 54, step 2: the Coral Dev Board is overloaded." },
    };
    const { controls, view } = NES.lab(el, {
      title: "Play the Consul agent",
      hint: "A UAV camera requests object detection with a QoS of 150 ms (slide 51). Run the slide scenarios in order, or move the sliders. The model behind it is illustrative and ours: processing time = base time × (1 + 2 × load²) with base times of 35, 55 and 60 ms, and a node is <em>critical</em> if network plus processing exceeds the QoS, in <em>warning</em> if its load is 70 % or more, otherwise in <em>pass</em>.",
    });
    const list = buttonList(controls, "Slide scenarios", [["a", "1. Request arrives"], ["b", "2. Network to UP worsens"], ["c", "3. Coral serves"], ["d", "4. Coral overloads"]], (k) => apply(k));
    const gl = NES.group(controls, "Node load");
    const loads = NODES.map((n) => NES.slider(gl, { label: n.name.split(" (")[0], min: 0, max: 100, step: 5, value: 20, fmt: (v) => v + " %" }));
    const gn = NES.group(controls, "Network latency to the camera");
    const nets = NODES.map((n) => NES.slider(gn, { label: n.name.split(" (")[0], min: 5, max: 150, step: 5, value: 20, fmt: (v) => v + " ms" }));
    const cards = h("div", { class: "ax-nodes" });
    view.append(cards);
    const chart = barChart(view, "Estimated end-to-end latency per node against the QoS");
    legend(view, [["net", "network"], ["inf", "processing"]]);
    const verdict = verdictBox(view);
    const log = h("ol", { class: "ax-log", "aria-label": "Event log" });
    view.append(log);
    let current = null;
    const RANK = { pass: 0, warning: 1, critical: 2 };
    function state() {
      return NODES.map((n, i) => {
        const load = loads[i].value / 100, proc = n.base * (1 + 2 * load * load), est = nets[i].value + proc;
        const health = est > QOS ? "critical" : load >= 0.7 ? "warning" : "pass";
        return { i, n, load: loads[i].value, net: nets[i].value, proc, est, health };
      });
    }
    function update(note) {
      const st = state();
      const cur = current == null ? null : st[current];
      let chosen = cur && cur.health === "pass" ? cur : st.slice().sort((a, b) => RANK[a.health] - RANK[b.health] || a.net - b.net)[0];
      const none = chosen.health === "critical";
      if (note) log.append(h("li", { text: note }));
      if (current !== chosen.i || !log.children.length) {
        const why = none ? "No node can meet the QoS; " + chosen.n.name + " is the least bad."
          : current == null ? "The Consul agent assigns the request to " + chosen.n.name + ": healthiest node, best network latency among those."
          : "Migration: " + NODES[current].name + " is " + st[current].health + (st[current].health === "critical" ? " (QoS not met)" : " (overloaded)") + ", so the detection moves to " + chosen.n.name + ".";
        log.append(h("li", { text: why }));
        current = chosen.i;
      }
      while (log.children.length > 12) log.removeChild(log.firstChild);
      log.scrollTop = log.scrollHeight;
      cards.innerHTML = "";
      st.forEach((s) => cards.append(h("div", { class: "ax-node " + s.health + (s.i === current ? " chosen" : "") }, [
        h("h4", { text: s.n.name }),
        h("span", { class: "ax-health", text: s.health }),
        h("p", { text: "load " + s.load + " %, network " + s.net + " ms" }),
        h("p", { text: "estimate " + Math.round(s.est) + " ms" }),
        h("span", { class: "ax-serving", text: s.i === current ? "serving the request" : "" }),
      ])));
      chart.set(st.map((s) => ({ name: s.n.name.split(" (")[0].replace(" Dev Board", ""), segs: [["net", s.net], ["inf", s.proc]], val: Math.round(s.est) + " ms", mark: QOS, sel: s.i === current })), 260);
      const c = st[current];
      if (none) setVerdict(verdict, "bad", "<b>Every node is critical: the QoS of 150 ms cannot be met.</b> The request would have to be rejected, served late, or sent somewhere else (another cluster or the cloud).");
      else setVerdict(verdict, c.health === "pass" ? "good" : "warn", "<b>" + c.n.name + " serves the request</b> at an estimated " + Math.round(c.est) + " ms (" + c.net + " ms network + " + Math.round(c.proc) + " ms processing), status " + c.health + ". " +
        (c.health === "pass" ? "The agent picks the healthiest node first and breaks ties by network latency, as on slide 52." : "No node is in pass, so the best of the rest is used."));
    }
    function apply(k) {
      const s = SCEN[k];
      if (k === "a" || k === "c") { current = null; log.innerHTML = ""; }
      NODES.forEach((n, i) => { loads[i].set(s.load[i]); nets[i].set(s.net[i]); });
      update(s.msg);
    }
    loads.concat(nets).forEach((s) => (s.onchange = () => { list.clear(); update(); }));
    list.set("a", true);
    apply("a");
  }

  /* =====================================================================
     Boot
     ===================================================================== */
  const LABS = {
    "infer-many": labInferMany,
    "sort-metrics": labSortMetrics,
    batch: labBatch,
    tradeoff: labTradeoff,
    "sort-drivers": labSortDrivers,
    levels: labLevels,
    "source-filter": labSourceFilter,
    "sort-offload": labSortOffload,
    pipeline: labPipeline,
    devices: labDevices,
    energy: labEnergy,
    budget: labBudget,
    breakeven: labBreakeven,
    "heavy-tail": labHeavyTail,
    selection: labSelection,
  };

  function boot() {
    NES.initPage();
    document.querySelectorAll("[data-lab]").forEach((el) => {
      const fn = LABS[el.dataset.lab];
      if (!fn) return;
      try { fn(el); } catch (e) { el.textContent = "This lab failed to load: " + e.message; console.error(e); }
    });
    NES.initQuizzes("advanced-embedded-ai", QUIZ);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
