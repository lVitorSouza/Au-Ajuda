type LangCode = 'pt-BR' | 'zh-CN' | 'es' | 'en' | 'fr';

interface TranslatedStrings {
    pageTitle: string;
    skipLink: string;
    openImageAria: string;
    closeMenuAria: string;
    slogan: string;
    logoAlt: string;
    navHome: string;
    navMap: string;
    floorTerreo: string;
    floor1: string;
    floor2: string;
    floor3: string;
    homeTitle: string;
    homeSubtitle: string;
    homeTipHtml: string;
    homeImageAlt: string;
    mapTitle: string;
    mapSubtitle: string;
    mapHintDefault: string;
    mapHintTerreo: string;
    mapHintAndar1: string;
    mapHintAndar2: string;
    mapHintAndar3: string;
    terreoSubtitle: string;
    andar1Subtitle: string;
    andar2Subtitle: string;
    andar3Subtitle: string;
    watchVideoTerreo: string;
    watchVideoAndar1: string;
    watchVideoAndar2: string;
    watchVideoAndar3: string;
    backToMap: string;
    backToPrevFloor: string;
    mediaDefaultTitle: string;
    mediaDefaultSubtitle: string;
    mediaNavigation: string;
    howToGetPrefix: string;
    videoUnsupported: string;
    zoomIn: string;
    zoomOut: string;
    zoomReset: string;
    zoomInAria: string;
    zoomOutAria: string;
    zoomResetAria: string;
    increaseFontAria: string;
    decreaseFontAria: string;
    resetFontAria: string;
    langSelectorAria: string;
    accessibilityAria: string;
    sidebarAria: string;
    sideMenuAria: string;
    mainNavAria: string;
    homeSectionAria: string;
    mapSectionAria: string;
    videoSectionAria: string;
    openMenuAria: string;
    closeModalAria: string;
    modalAria: string;
    footerRf4: string;
    footerRf5: string;
    fontIncreasedMsg: string;
    fontDecreasedMsg: string;
    fontResetMsg: string;
    imageZoomMsg: string;
    modalOpenedMsg: string;
    modalClosedMsg: string;
    loc_entrada_principal: string;
    loc_central_informacoes: string;
    loc_espaco_convivencia: string;
    loc_cantina: string;
    loc_biblioteca: string;
    loc_sanitarios_terreo: string;
    loc_salao_beleza: string;
    loc_laboratorio_optica: string;
    loc_cozinha_pedagogica: string;
    loc_sala_reunioes: string;
    loc_estacionamento_inferior: string;
    loc_estacionamento_superior: string;
    loc_andar1_sala6: string;
    loc_andar1_sala7: string;
    loc_andar1_sala8: string;
    loc_andar1_salas9_10: string;
    loc_andar1_apoio: string;
    loc_andar1_elevador: string;
    loc_andar2_sinalizacao: string;
    loc_andar2_coordenacao: string;
    loc_andar2_salas11_12: string;
    loc_andar2_salas13_14: string;
    loc_andar2_sala15: string;
    loc_andar3_auditorio: string;
    loc_andar3_sala17: string;
    loc_andar3_coordenacao: string;
    loc_andar3_elevador: string;
}

interface LocalizedMediaCopy {
    title: string;
    desc: string;
    captions?: string[];
}

interface LocationEntry {
    thumb: string;
    videoSrc?: string;
    images?: string[];
    i18n: Record<LangCode, LocalizedMediaCopy>;
}

const I18N: Record<LangCode, TranslatedStrings> = {
    'pt-BR': {
        skipLink: 'Pular para o conteúdo',
        openImageAria: 'Abrir em tela cheia',
        closeMenuAria: 'Fechar menu',
        pageTitle: 'Au Ajuda - Continue Criando Acessibilidade',
        slogan: 'Continue Criando Acessibilidade',
        logoAlt: 'Logotipo do sistema Au Ajuda',
        navHome: 'Início',
        navMap: 'Mapa da Unidade',
        floorTerreo: 'Térreo',
        floor1: '1º Andar',
        floor2: '2º Andar',
        floor3: '3º Andar',
        homeTitle: 'Bem-vindo ao Senac!',
        homeSubtitle: 'Toque nos botões acima ou no menu lateral para navegar pela unidade.',
        homeTipHtml: '<strong>Dica:</strong> use a navegação por andares para encontrar mais rápido a recepção, os banheiros, as salas e o atendimento.',
        homeImageAlt: 'Fachada do prédio Senac Londrina Centro',
        mapTitle: 'Mapa da Unidade',
        mapSubtitle: 'Selecione um andar para mais detalhes.',
        mapHintDefault: 'Escolha um andar para ver onde encontrar recepção, salas e apoio.',
        mapHintTerreo: 'No térreo, você encontra a Entrada Principal, Central de Informações, Biblioteca, Cantina, Sanitários, Salas 1 a 5 e Estacionamentos.',
        mapHintAndar1: 'No 1º andar, você encontra as Salas de Informática (6 a 10), Núcleo de Apoio Discente, Coordenação e Elevador.',
        mapHintAndar2: 'No 2º andar, há as Salas 11 a 15, Coordenação de Cursos, Bebedouros e Sanitários.',
        mapHintAndar3: 'No 3º andar, você encontra o Auditório, Salas 16 e 17, Coordenação de Cursos, Sanitário e Elevador.',
        terreoSubtitle: 'Você está no Térreo, aonde deseja ir?',
        andar1Subtitle: 'Ambientes Pedagógicos de Informática (Salas 6 a 10), Núcleo de Apoio Discente e Elevador.',
        andar2Subtitle: 'Ambientes Pedagógicos (Salas 11 a 15), Coordenação de Cursos, Bebedouros e Sanitários.',
        andar3Subtitle: 'Ambientes Pedagógicos (Salas 16 e 17), Auditório, Coordenação de Cursos e Elevador.',
        watchVideoTerreo: 'Assistir Vídeo MP4 do Térreo',
        watchVideoAndar1: 'Assistir Vídeo MP4 do 1º Andar',
        watchVideoAndar2: 'Assistir Vídeo MP4 do 2º Andar',
        watchVideoAndar3: 'Assistir Vídeo MP4 do 3º Andar',
        backToMap: 'Voltar ao Mapa',
        backToPrevFloor: 'Voltar à tela anterior',
        mediaDefaultTitle: 'Vídeos e Imagens',
        mediaDefaultSubtitle: 'Siga as instruções nas imagens ou no vídeo para chegar ao seu destino.',
        mediaNavigation: 'Navegação',
        howToGetPrefix: 'Como chegar:',
        videoUnsupported: 'Seu navegador não suporta vídeos em HTML5.',
        zoomIn: 'Ampliar',
        zoomOut: 'Reduzir',
        zoomReset: 'Redefinir',
        zoomInAria: 'Ampliar imagem',
        zoomOutAria: 'Reduzir imagem',
        zoomResetAria: 'Redefinir zoom da imagem',
        increaseFontAria: 'Aumentar tamanho do texto',
        decreaseFontAria: 'Diminuir tamanho do texto',
        resetFontAria: 'Redefinir tamanho do texto para 100%',
        langSelectorAria: 'Selecionar idioma',
        accessibilityAria: 'Controles de acessibilidade de texto',
        sidebarAria: 'Menu lateral principal',
        sideMenuAria: 'Menu lateral',
        mainNavAria: 'Navegação principal',
        homeSectionAria: 'Tela inicial',
        mapSectionAria: 'Mapa da unidade',
        videoSectionAria: 'Informações do local selecionado',
        openMenuAria: 'Abrir menu',
        closeModalAria: 'Fechar imagem',
        modalAria: 'Visualização ampliada da imagem',
        footerRf4: 'RF4: Compatível com WiFi, 4G, 5G e LTE',
        footerRf5: 'RF5: Funcionamento em Rede Local/localhost',
        fontIncreasedMsg: 'Tamanho do texto aumentado para',
        fontDecreasedMsg: 'Tamanho do texto reduzido para',
        fontResetMsg: 'Tamanho do texto redefinido para 100%',
        imageZoomMsg: 'Imagem ajustada para',
        modalOpenedMsg: 'Imagem expandida em tela cheia',
        modalClosedMsg: 'Imagem fechada',
        loc_entrada_principal: 'Entrada Principal',
        loc_central_informacoes: 'Central de Informações e Matrículas',
        loc_espaco_convivencia: 'Espaço de Convivência',
        loc_cantina: 'Cantina / Refeitório',
        loc_biblioteca: 'Biblioteca',
        loc_sanitarios_terreo: 'Sanitários (Fem / Masc / Acessível)',
        loc_salao_beleza: 'Salão de Beleza Escola (Salas 1 a 3)',
        loc_laboratorio_optica: 'Ambiente Pedagógico de Óptica (Sala 4)',
        loc_cozinha_pedagogica: 'Cozinha Pedagógica (Sala 5)',
        loc_sala_reunioes: 'Sala de Reuniões',
        loc_estacionamento_inferior: 'Estacionamento Inferior',
        loc_estacionamento_superior: 'Estacionamento Superior',
        loc_andar1_sala6: 'Sala 6 - Informática / Hardware',
        loc_andar1_sala7: 'Sala 7 - Informática',
        loc_andar1_sala8: 'Sala 8 - Informática',
        loc_andar1_salas9_10: 'Salas 9 e 10 - Informática',
        loc_andar1_apoio: 'Núcleo de Apoio Discente',
        loc_andar1_elevador: 'Elevador e Escadas (1º Andar)',
        loc_andar2_sinalizacao: 'Sinalização e Acesso (2º Andar)',
        loc_andar2_coordenacao: 'Coordenação de Cursos (2º Andar)',
        loc_andar2_salas11_12: 'Salas 11 e 12 - Ambientes Pedagógicos',
        loc_andar2_salas13_14: 'Salas 13 e 14 - Ambientes Pedagógicos',
        loc_andar2_sala15: 'Sala 15 - Ambiente Pedagógico de Estética',
        loc_andar3_auditorio: 'Auditório (120 lugares)',
        loc_andar3_sala17: 'Sala 17 - Ambiente Pedagógico',
        loc_andar3_coordenacao: 'Coordenação de Cursos (3º Andar)',
        loc_andar3_elevador: 'Elevador e Acesso (3º Andar)'
    },
    'zh-CN': {
        skipLink: '跳到主要内容',
        openImageAria: '全屏打开',
        closeMenuAria: '关闭菜单',
        pageTitle: 'Au Ajuda - 持续打造无障碍环境',
        slogan: '持续打造无障碍环境',
        logoAlt: 'Au Ajuda 系统标志',
        navHome: '首页',
        navMap: '校区地图',
        floorTerreo: '地面层（Térreo）',
        floor1: '1楼（1º Andar）',
        floor2: '2楼（2º Andar）',
        floor3: '3楼（3º Andar）',
        homeTitle: '欢迎来到 Senac！',
        homeSubtitle: '点击上方按钮或侧边菜单即可浏览校区各楼层指引。',
        homeTipHtml: '<strong>提示：</strong> 使用楼层导航可以更快找到接待处、洗手间、教室和咨询服务。',
        homeImageAlt: 'Senac 隆德里纳中心校区大楼外观',
        mapTitle: '校区地图',
        mapSubtitle: '请选择一个楼层查看详细信息。',
        mapHintDefault: '选择一个楼层，查看接待处、教室和学生支持区域位置。',
        mapHintTerreo: '地面层设有正门入口、信息与注册中心、图书馆、餐厅/食堂、洗手间、1至5号教室及停车场。',
        mapHintAndar1: '1楼设有计算机教室（6至10号教室）、学生支持中心、课程协调室及电梯。',
        mapHintAndar2: '2楼设有11至15号教室、课程协调室、饮水机及洗手间。',
        mapHintAndar3: '3楼设有大礼堂、16与17号教室、课程协调室、洗手间及电梯。',
        terreoSubtitle: '您目前位于地面层，想去哪里？',
        andar1Subtitle: '计算机教学区（6至10号教室）、学生支持中心与电梯。',
        andar2Subtitle: '教学区（11至15号教室）、课程协调室、饮水机与洗手间。',
        andar3Subtitle: '教学区（16与17号教室）、大礼堂、课程协调室与电梯。',
        watchVideoTerreo: '观看地面层导览视频 (MP4)',
        watchVideoAndar1: '观看1楼导览视频 (MP4)',
        watchVideoAndar2: '观看2楼导览视频 (MP4)',
        watchVideoAndar3: '观看3楼导览视频 (MP4)',
        backToMap: '返回地图',
        backToPrevFloor: '返回上一页',
        mediaDefaultTitle: '视频与图片指引',
        mediaDefaultSubtitle: '请按照图片或视频中的无障碍路线前往目的地。',
        mediaNavigation: '路线导航',
        howToGetPrefix: '前往路线：',
        videoUnsupported: '您的浏览器不支持 HTML5 视频播放。',
        zoomIn: '放大',
        zoomOut: '缩小',
        zoomReset: '重置',
        zoomInAria: '放大图片',
        zoomOutAria: '缩小图片',
        zoomResetAria: '重置图片缩放',
        increaseFontAria: '放大文字大小',
        decreaseFontAria: '缩小文字大小',
        resetFontAria: '将文字大小重置为 100%',
        langSelectorAria: '选择语言',
        accessibilityAria: '文字无障碍缩放控制',
        sidebarAria: '主侧边栏菜单',
        sideMenuAria: '侧边栏菜单',
        mainNavAria: '主导航',
        homeSectionAria: '首页',
        mapSectionAria: '校区地图',
        videoSectionAria: '所选地点详情',
        openMenuAria: '打开菜单',
        closeModalAria: '关闭图片',
        modalAria: '图片全屏预览',
        footerRf4: 'RF4：兼容 WiFi、4G、5G 和 LTE 网络',
        footerRf5: 'RF5：支持本地网络 / localhost 运行',
        fontIncreasedMsg: '文字大小已放大至',
        fontDecreasedMsg: '文字大小已缩小至',
        fontResetMsg: '文字大小已重置为 100%',
        imageZoomMsg: '图片缩放比例已调整为',
        modalOpenedMsg: '图片已全屏打开',
        modalClosedMsg: '图片已关闭',
        loc_entrada_principal: '正门入口',
        loc_central_informacoes: '信息与注册中心',
        loc_espaco_convivencia: '公共休息区',
        loc_cantina: '食堂 / 餐厅',
        loc_biblioteca: '图书馆',
        loc_sanitarios_terreo: '洗手间（女 / 男 / 无障碍）',
        loc_salao_beleza: '美容教学沙龙（1至3号室）',
        loc_laboratorio_optica: '视光教学实验室（4号室）',
        loc_cozinha_pedagogica: '烹饪教学厨房（5号室）',
        loc_sala_reunioes: '会议室',
        loc_estacionamento_inferior: '下层停车场',
        loc_estacionamento_superior: '上层停车场',
        loc_andar1_sala6: '6号教室 - 计算机与硬件',
        loc_andar1_sala7: '7号教室 - 计算机教学室',
        loc_andar1_sala8: '8号教室 - 计算机教学室',
        loc_andar1_salas9_10: '9号和10号教室 - 计算机',
        loc_andar1_apoio: '学生支持中心',
        loc_andar1_elevador: '1楼电梯与楼梯',
        loc_andar2_sinalizacao: '2楼指示牌与通道',
        loc_andar2_coordenacao: '课程协调室（2楼）',
        loc_andar2_salas11_12: '11号和12号教室 - 常规教学室',
        loc_andar2_salas13_14: '13号和14号教室 - 常规教学室',
        loc_andar2_sala15: '15号教室 - 美学教学室',
        loc_andar3_auditorio: '大礼堂（可容纳120人）',
        loc_andar3_sala17: '17号教室 - 常规教学室',
        loc_andar3_coordenacao: '课程协调室（3楼）',
        loc_andar3_elevador: '3楼电梯与楼梯入口'
    },
    'es': {
        skipLink: 'Saltar al contenido',
        openImageAria: 'Abrir en pantalla completa',
        closeMenuAria: 'Cerrar menú',
        pageTitle: 'Au Ajuda - Sigamos Creando Accesibilidad',
        slogan: 'Sigamos Creando Accesibilidad',
        logoAlt: 'Logotipo del sistema Au Ajuda',
        navHome: 'Inicio',
        navMap: 'Mapa de la Unidad',
        floorTerreo: 'Planta Baja',
        floor1: '1er Piso',
        floor2: '2do Piso',
        floor3: '3er Piso',
        homeTitle: '¡Bienvenido a Senac!',
        homeSubtitle: 'Toca los botones de arriba o el menú lateral para navegar por la sede.',
        homeTipHtml: '<strong>Consejo:</strong> usa la navegación por pisos para encontrar recepción, baños, aulas y atención más rápido.',
        homeImageAlt: 'Fachada del edificio Senac Londrina Centro',
        mapTitle: 'Mapa de la Unidad',
        mapSubtitle: 'Selecciona un piso para más detalles.',
        mapHintDefault: 'Elige un piso para ver dónde encontrar recepción, aulas y áreas de apoyo.',
        mapHintTerreo: 'En la planta baja encontrarás Entrada Principal, Centro de Información, Biblioteca, Cafetería, Baños, Salas 1 a 5 y Estacionamientos.',
        mapHintAndar1: 'En el 1er piso encontrarás las Salas de Informática (6 a 10), Núcleo de Apoyo al Estudiante, Coordinación y Ascensor.',
        mapHintAndar2: 'En el 2do piso están las Salas 11 a 15, Coordinación de Cursos, Bebederos y Baños.',
        mapHintAndar3: 'En el 3er piso encontrarás el Auditorio, Salas 16 y 17, Coordinación de Cursos, Baño y Ascensor.',
        terreoSubtitle: 'Estás en la Planta Baja, ¿a dónde deseas ir?',
        andar1Subtitle: 'Ambientes Pedagógicos de Informática (Salas 6 a 10), Apoyo al Estudiante y Ascensor.',
        andar2Subtitle: 'Ambientes Pedagógicos (Salas 11 a 15), Coordinación de Cursos, Bebederos y Baños.',
        andar3Subtitle: 'Ambientes Pedagógicos (Salas 16 y 17), Auditorio, Coordinación de Cursos y Ascensor.',
        watchVideoTerreo: 'Ver Video MP4 de Planta Baja',
        watchVideoAndar1: 'Ver Video MP4 del 1er Piso',
        watchVideoAndar2: 'Ver Video MP4 del 2do Piso',
        watchVideoAndar3: 'Ver Video MP4 del 3er Piso',
        backToMap: 'Volver al Mapa',
        backToPrevFloor: 'Volver a la pantalla anterior',
        mediaDefaultTitle: 'Videos e Imágenes',
        mediaDefaultSubtitle: 'Sigue las instrucciones en las imágenes o en el video para llegar a tu destino.',
        mediaNavigation: 'Navegación',
        howToGetPrefix: 'Cómo llegar:',
        videoUnsupported: 'Tu navegador no admite videos en HTML5.',
        zoomIn: 'Ampliar',
        zoomOut: 'Reducir',
        zoomReset: 'Restablecer',
        zoomInAria: 'Ampliar imagen',
        zoomOutAria: 'Reducir imagen',
        zoomResetAria: 'Restablecer zoom de la imagen',
        increaseFontAria: 'Aumentar tamaño del texto',
        decreaseFontAria: 'Disminuir tamaño del texto',
        resetFontAria: 'Restablecer tamaño del texto al 100%',
        langSelectorAria: 'Seleccionar idioma',
        accessibilityAria: 'Controles de accesibilidad de texto',
        sidebarAria: 'Menú lateral principal',
        sideMenuAria: 'Menú lateral',
        mainNavAria: 'Navegación principal',
        homeSectionAria: 'Pantalla de inicio',
        mapSectionAria: 'Mapa de la unidad',
        videoSectionAria: 'Información del lugar seleccionado',
        openMenuAria: 'Abrir menú',
        closeModalAria: 'Cerrar imagen',
        modalAria: 'Vista ampliada de la imagen',
        footerRf4: 'RF4: Compatible con WiFi, 4G, 5G y LTE',
        footerRf5: 'RF5: Funcionamiento en Red Local/localhost',
        fontIncreasedMsg: 'Tamaño del texto aumentado a',
        fontDecreasedMsg: 'Tamaño del texto reducido a',
        fontResetMsg: 'Tamaño del texto restablecido al 100%',
        imageZoomMsg: 'Imagen ajustada a',
        modalOpenedMsg: 'Imagen ampliada en pantalla completa',
        modalClosedMsg: 'Imagen cerrada',
        loc_entrada_principal: 'Entrada Principal',
        loc_central_informacoes: 'Centro de Información y Matrículas',
        loc_espaco_convivencia: 'Espacio de Convivencia',
        loc_cantina: 'Cafetería / Comedor',
        loc_biblioteca: 'Biblioteca',
        loc_sanitarios_terreo: 'Baños (Fem / Masc / Accesible)',
        loc_salao_beleza: 'Salón de Belleza Escuela (Salas 1 a 3)',
        loc_laboratorio_optica: 'Laboratorio Pedagógico de Óptica (Sala 4)',
        loc_cozinha_pedagogica: 'Cocina Pedagógica (Sala 5)',
        loc_sala_reunioes: 'Sala de Reuniones',
        loc_estacionamento_inferior: 'Estacionamiento Inferior',
        loc_estacionamento_superior: 'Estacionamiento Superior',
        loc_andar1_sala6: 'Sala 6 - Informática / Hardware',
        loc_andar1_sala7: 'Sala 7 - Informática',
        loc_andar1_sala8: 'Sala 8 - Informática',
        loc_andar1_salas9_10: 'Salas 9 y 10 - Informática',
        loc_andar1_apoio: 'Núcleo de Apoyo al Estudiante',
        loc_andar1_elevador: 'Ascensor y Escaleras (1er Piso)',
        loc_andar2_sinalizacao: 'Señalización y Acceso (2do Piso)',
        loc_andar2_coordenacao: 'Coordinación de Cursos (2do Piso)',
        loc_andar2_salas11_12: 'Salas 11 y 12 - Ambientes Pedagógicos',
        loc_andar2_salas13_14: 'Salas 13 y 14 - Ambientes Pedagógicos',
        loc_andar2_sala15: 'Sala 15 - Ambiente Pedagógico de Estética',
        loc_andar3_auditorio: 'Auditorio (120 plazas)',
        loc_andar3_sala17: 'Sala 17 - Ambiente Pedagógico',
        loc_andar3_coordenacao: 'Coordinación de Cursos (3er Piso)',
        loc_andar3_elevador: 'Ascensor y Acceso (3er Piso)'
    },
    'en': {
        skipLink: 'Skip to content',
        openImageAria: 'Open in full screen',
        closeMenuAria: 'Close menu',
        pageTitle: 'Au Ajuda - Keep Creating Accessibility',
        slogan: 'Keep Creating Accessibility',
        logoAlt: 'Au Ajuda system logo',
        navHome: 'Home',
        navMap: 'Campus Map',
        floorTerreo: 'Ground Floor',
        floor1: '1st Floor',
        floor2: '2nd Floor',
        floor3: '3rd Floor',
        homeTitle: 'Welcome to Senac!',
        homeSubtitle: 'Tap the buttons above or use the side menu to navigate the building.',
        homeTipHtml: '<strong>Tip:</strong> use floor navigation to quickly find the reception desk, restrooms, classrooms, and student services.',
        homeImageAlt: 'Senac Londrina Centro building facade',
        mapTitle: 'Campus Map',
        mapSubtitle: 'Select a floor for more details.',
        mapHintDefault: 'Choose a floor to see where to find reception, classrooms, and support services.',
        mapHintTerreo: 'On the ground floor you will find the Main Entrance, Information Desk, Library, Cafeteria, Restrooms, Rooms 1–5, and Parking.',
        mapHintAndar1: 'On the 1st floor you will find Computer Labs (Rooms 6–10), Student Support Center, Coordination, and Elevator.',
        mapHintAndar2: 'On the 2nd floor there are Rooms 11–15, Course Coordination, Drinking Fountains, and Restrooms.',
        mapHintAndar3: 'On the 3rd floor you will find the Auditorium, Rooms 16–17, Course Coordination, Restroom, and Elevator.',
        terreoSubtitle: 'You are on the Ground Floor. Where would you like to go?',
        andar1Subtitle: 'Computer Learning Labs (Rooms 6 to 10), Student Support Center, and Elevator.',
        andar2Subtitle: 'Classrooms (Rooms 11 to 15), Course Coordination, Drinking Fountains, and Restrooms.',
        andar3Subtitle: 'Classrooms (Rooms 16 and 17), Auditorium, Course Coordination, and Elevator.',
        watchVideoTerreo: 'Watch Ground Floor MP4 Video',
        watchVideoAndar1: 'Watch 1st Floor MP4 Video',
        watchVideoAndar2: 'Watch 2nd Floor MP4 Video',
        watchVideoAndar3: 'Watch 3rd Floor MP4 Video',
        backToMap: 'Back to Map',
        backToPrevFloor: 'Back to previous screen',
        mediaDefaultTitle: 'Videos and Images',
        mediaDefaultSubtitle: 'Follow the instructions in the images or video to reach your destination.',
        mediaNavigation: 'Navigation',
        howToGetPrefix: 'How to get to:',
        videoUnsupported: 'Your browser does not support HTML5 video.',
        zoomIn: 'Zoom In',
        zoomOut: 'Zoom Out',
        zoomReset: 'Reset',
        zoomInAria: 'Zoom in on image',
        zoomOutAria: 'Zoom out of image',
        zoomResetAria: 'Reset image zoom',
        increaseFontAria: 'Increase text size',
        decreaseFontAria: 'Decrease text size',
        resetFontAria: 'Reset text size to 100%',
        langSelectorAria: 'Select language',
        accessibilityAria: 'Text accessibility controls',
        sidebarAria: 'Main sidebar menu',
        sideMenuAria: 'Sidebar menu',
        mainNavAria: 'Main navigation',
        homeSectionAria: 'Home screen',
        mapSectionAria: 'Campus map',
        videoSectionAria: 'Selected location details',
        openMenuAria: 'Open menu',
        closeModalAria: 'Close image',
        modalAria: 'Expanded image viewer',
        footerRf4: 'RF4: Compatible with WiFi, 4G, 5G, and LTE',
        footerRf5: 'RF5: Works on Local Network / localhost',
        fontIncreasedMsg: 'Text size increased to',
        fontDecreasedMsg: 'Text size decreased to',
        fontResetMsg: 'Text size reset to 100%',
        imageZoomMsg: 'Image zoom set to',
        modalOpenedMsg: 'Image expanded in full screen',
        modalClosedMsg: 'Image closed',
        loc_entrada_principal: 'Main Entrance',
        loc_central_informacoes: 'Information & Enrollment Center',
        loc_espaco_convivencia: 'Lounge / Common Area',
        loc_cantina: 'Cafeteria / Dining Area',
        loc_biblioteca: 'Library',
        loc_sanitarios_terreo: 'Restrooms (Women / Men / Accessible)',
        loc_salao_beleza: 'Training Beauty Salon (Rooms 1–3)',
        loc_laboratorio_optica: 'Optics Training Lab (Room 4)',
        loc_cozinha_pedagogica: 'Training Kitchen (Room 5)',
        loc_sala_reunioes: 'Meeting Room',
        loc_estacionamento_inferior: 'Lower Parking Lot',
        loc_estacionamento_superior: 'Upper Parking Lot',
        loc_andar1_sala6: 'Room 6 - IT / Hardware Lab',
        loc_andar1_sala7: 'Room 7 - IT Lab',
        loc_andar1_sala8: 'Room 8 - IT Lab',
        loc_andar1_salas9_10: 'Rooms 9 & 10 - IT Labs',
        loc_andar1_apoio: 'Student Support Center',
        loc_andar1_elevador: 'Elevator & Stairs (1st Floor)',
        loc_andar2_sinalizacao: 'Signage & Access (2nd Floor)',
        loc_andar2_coordenacao: 'Course Coordination (2nd Floor)',
        loc_andar2_salas11_12: 'Rooms 11 & 12 - Classrooms',
        loc_andar2_salas13_14: 'Rooms 13 & 14 - Classrooms',
        loc_andar2_sala15: 'Room 15 - Aesthetics Lab',
        loc_andar3_auditorio: 'Auditorium (120 seats)',
        loc_andar3_sala17: 'Room 17 - Classroom',
        loc_andar3_coordenacao: 'Course Coordination (3rd Floor)',
        loc_andar3_elevador: 'Elevator & Stair Access (3rd Floor)'
    },
    'fr': {
        skipLink: 'Aller au contenu',
        openImageAria: 'Ouvrir en plein écran',
        closeMenuAria: 'Fermer le menu',
        pageTitle: 'Au Ajuda - Continuons à créer de l’accessibilité',
        slogan: 'Continuons à créer de l’accessibilité',
        logoAlt: 'Logo du système Au Ajuda',
        navHome: 'Accueil',
        navMap: 'Plan du campus',
        floorTerreo: 'Rez-de-chaussée',
        floor1: '1er étage',
        floor2: '2e étage',
        floor3: '3e étage',
        homeTitle: 'Bienvenue au Senac !',
        homeSubtitle: 'Touchez les boutons ci-dessus ou le menu latéral pour naviguer dans le bâtiment.',
        homeTipHtml: '<strong>Astuce :</strong> utilisez la navigation par étage pour trouver rapidement l’accueil, les toilettes, les salles et les services.',
        homeImageAlt: 'Façade du bâtiment Senac Londrina Centro',
        mapTitle: 'Plan du campus',
        mapSubtitle: 'Sélectionnez un étage pour plus de détails.',
        mapHintDefault: 'Choisissez un étage pour voir où trouver l’accueil, les salles et le soutien.',
        mapHintTerreo: 'Au rez-de-chaussée se trouvent l’Entrée principale, le bureau d’information, la Bibliothèque, la Cafétéria, les Toilettes, les Salles 1 à 5 et les Parkings.',
        mapHintAndar1: 'Au 1er étage se trouvent les Salles d’Informatique (6 à 10), le Centre de soutien étudiant, la Coordination et l’Ascenseur.',
        mapHintAndar2: 'Au 2e étage se trouvent les Salles 11 à 15, la Coordination des cours, les Fontaines à eau et les Toilettes.',
        mapHintAndar3: 'Au 3e étage se trouvent l’Auditorium, les Salles 16 et 17, la Coordination des cours, les Toilettes et l’Ascenseur.',
        terreoSubtitle: 'Vous êtes au Rez-de-chaussée, où souhaitez-vous aller ?',
        andar1Subtitle: 'Salles d’Informatique (Salles 6 à 10), Centre de soutien étudiant et Ascenseur.',
        andar2Subtitle: 'salles de cours (Salles 11 à 15), Coordination des cours, Fontaines et Toilettes.',
        andar3Subtitle: 'salles de cours (Salles 16 et 17), Auditorium, Coordination des cours et Ascenseur.',
        watchVideoTerreo: 'Regarder la vidéo MP4 du Rez-de-chaussée',
        watchVideoAndar1: 'Regarder la vidéo MP4 du 1er étage',
        watchVideoAndar2: 'Regarder la vidéo MP4 du 2e étage',
        watchVideoAndar3: 'Regarder la vidéo MP4 du 3e étage',
        backToMap: 'Retour au plan',
        backToPrevFloor: 'Retour à l’écran précédent',
        mediaDefaultTitle: 'Vidéos et images',
        mediaDefaultSubtitle: 'Suivez les instructions sur les images ou dans la vidéo pour atteindre votre destination.',
        mediaNavigation: 'Navigation',
        howToGetPrefix: 'Comment s’y rendre :',
        videoUnsupported: 'Votre navigateur ne prend pas en charge la vidéo HTML5.',
        zoomIn: 'Agrandir',
        zoomOut: 'Réduire',
        zoomReset: 'Réinitialiser',
        zoomInAria: 'Agrandir l’image',
        zoomOutAria: 'Réduire l’image',
        zoomResetAria: 'Réinitialiser le zoom de l’image',
        increaseFontAria: 'Augmenter la taille du texte',
        decreaseFontAria: 'Réduire la taille du texte',
        resetFontAria: 'Réinitialiser la taille du texte à 100 %',
        langSelectorAria: 'Choisir la langue',
        accessibilityAria: 'Contrôles d’accessibilité du texte',
        sidebarAria: 'Menu latéral principal',
        sideMenuAria: 'Menu latéral',
        mainNavAria: 'Navigation principale',
        homeSectionAria: 'Écran d’accueil',
        mapSectionAria: 'Plan du campus',
        videoSectionAria: 'Détails du lieu sélectionné',
        openMenuAria: 'Ouvrir le menu',
        closeModalAria: 'Fermer l’image',
        modalAria: 'Aperçu plein écran de l’image',
        footerRf4: 'RF4 : Compatible avec WiFi, 4G, 5G et LTE',
        footerRf5: 'RF5 : Fonctionnement en réseau local / localhost',
        fontIncreasedMsg: 'Taille du texte augmentée à',
        fontDecreasedMsg: 'Taille du texte réduite à',
        fontResetMsg: 'Taille du texte réinitialisée à 100 %',
        imageZoomMsg: 'Zoom de l’image réglé sur',
        modalOpenedMsg: 'Image agrandie en plein écran',
        modalClosedMsg: 'Image fermée',
        loc_entrada_principal: 'Entrée principale',
        loc_central_informacoes: 'Centre d’information et d’inscriptions',
        loc_espaco_convivencia: 'Espace de convivialité',
        loc_cantina: 'Cafétéria / Réfectoire',
        loc_biblioteca: 'Bibliothèque',
        loc_sanitarios_terreo: 'Toilettes (Femmes / Hommes / Accessible)',
        loc_salao_beleza: 'Salon de beauté pédagogique (Salles 1 à 3)',
        loc_laboratorio_optica: 'Laboratoire pédagogique d’optique (Salle 4)',
        loc_cozinha_pedagogica: 'Cuisine pédagogique (Salle 5)',
        loc_sala_reunioes: 'Salle de réunion',
        loc_estacionamento_inferior: 'Parking inférieur',
        loc_estacionamento_superior: 'Parking supérieur',
        loc_andar1_sala6: 'Salle 6 - Informatique / Matériel',
        loc_andar1_sala7: 'Salle 7 - Informatique',
        loc_andar1_sala8: 'Salle 8 - Informatique',
        loc_andar1_salas9_10: 'Salles 9 et 10 - Informatique',
        loc_andar1_apoio: 'Centre de soutien étudiant',
        loc_andar1_elevador: 'Ascenseur et Escaliers (1er étage)',
        loc_andar2_sinalizacao: 'Signalétique et Accès (2e étage)',
        loc_andar2_coordenacao: 'Coordination des cours (2e étage)',
        loc_andar2_salas11_12: 'Salles 11 et 12 - salles de cours',
        loc_andar2_salas13_14: 'Salles 13 et 14 - salles de cours',
        loc_andar2_sala15: 'Salle 15 - Salle Pédagogique d’Esthétique',
        loc_andar3_auditorio: 'Auditorium (120 places)',
        loc_andar3_sala17: 'Salle 17 - salle de cours',
        loc_andar3_coordenacao: 'Coordination des cours (3e étage)',
        loc_andar3_elevador: 'Ascenseur et Accès (3e étage)'
    }
};

const locationDB: Record<string, LocationEntry> = {
    // === VÍDEOS MP4 DOS ANDARES ===
    'video-terreo': {
        thumb: 'assets/images/terreo/entrada-fachada.webp',
        videoSrc: 'terreo.mp4',
        i18n: {
            'pt-BR': { title: 'Vídeo do Térreo', desc: 'Tour completo de navegação do Térreo em vídeo.' },
            'zh-CN': { title: '地面层导览视频', desc: '地面层完整无障碍导航视频指南。' },
            'es': { title: 'Video de la Planta Baja', desc: 'Recorrido completo en video por la Planta Baja.' },
            'en': { title: 'Ground Floor Video', desc: 'Complete guided navigation video tour of the Ground Floor.' },
            'fr': { title: 'Vidéo du Rez-de-chaussée', desc: 'Visite guidée complète en vidéo du Rez-de-chaussée.' }
        }
    },
    'video-andar1': {
        thumb: 'assets/images/andar1/salas-9-10-corredor.webp',
        videoSrc: '1 andar.mp4',
        i18n: {
            'pt-BR': { title: 'Vídeo do 1º Andar', desc: 'Tour completo de navegação do 1º Andar em vídeo.' },
            'zh-CN': { title: '1楼导览视频', desc: '1楼完整无障碍导航视频指南。' },
            'es': { title: 'Video del 1er Piso', desc: 'Recorrido completo en video por el 1er Piso.' },
            'en': { title: '1st Floor Video', desc: 'Complete guided navigation video tour of the 1st Floor.' },
            'fr': { title: 'Vidéo du 1er étage', desc: 'Visite guidée complète en vidéo du 1er étage.' }
        }
    },
    'video-andar2': {
        thumb: 'assets/images/andar2/placa-indicativa.webp',
        videoSrc: '2 andar.mp4',
        i18n: {
            'pt-BR': { title: 'Vídeo do 2º Andar', desc: 'Tour completo de navegação do 2º Andar em vídeo.' },
            'zh-CN': { title: '2楼导览视频', desc: '2楼完整无障碍导航视频指南。' },
            'es': { title: 'Video del 2do Piso', desc: 'Recorrido completo en video por el 2do Piso.' },
            'en': { title: '2nd Floor Video', desc: 'Complete guided navigation video tour of the 2nd Floor.' },
            'fr': { title: 'Vidéo du 2e étage', desc: 'Visite guidée complète en vidéo du 2e étage.' }
        }
    },
    'video-andar3': {
        thumb: 'assets/images/andar3/auditorio.webp',
        videoSrc: '3 andar.mp4',
        i18n: {
            'pt-BR': { title: 'Vídeo do 3º Andar', desc: 'Tour completo de navegação do 3º Andar em vídeo.' },
            'zh-CN': { title: '3楼导览视频', desc: '3楼完整无障碍导航视频指南。' },
            'es': { title: 'Video del 3er Piso', desc: 'Recorrido completo en video por el 3er Piso.' },
            'en': { title: '3rd Floor Video', desc: 'Complete guided navigation video tour of the 3rd Floor.' },
            'fr': { title: 'Vidéo du 3e étage', desc: 'Visite guidée complète en vidéo du 3e étage.' }
        }
    },

    // === TÉRREO ===
    'entrada-principal': {
        thumb: 'assets/images/terreo/entrada-fachada.webp',
        images: ['assets/images/terreo/entrada-fachada.webp', 'assets/images/terreo/entrada-porta-principal.webp'],
        i18n: {
            'pt-BR': {
                title: 'Entrada Principal',
                desc: 'Imagens da fachada e porta de acesso principal com rampa e piso tátil.',
                captions: ['Fachada da Faculdade Senac Londrina Centro', 'Porta principal com piso tátil']
            },
            'zh-CN': {
                title: '正门入口',
                desc: '正门外立面、无障碍坡道及盲道入口指引。',
                captions: ['Senac 隆德里纳中心校区正门外观', '正门玻璃入口与盲道']
            },
            'es': {
                title: 'Entrada Principal',
                desc: 'Imágenes de la fachada y puerta principal con rampa y piso táctil.',
                captions: ['Fachada de la Facultad Senac Londrina Centro', 'Puerta principal con piso táctil']
            },
            'en': {
                title: 'Main Entrance',
                desc: 'Views of the facade and main entrance door with ramp and tactile paving.',
                captions: ['Senac Londrina Centro facade', 'Main entrance door with tactile paving']
            },
            'fr': {
                title: 'Entrée principale',
                desc: 'Images de la façade et de la porte principale avec rampe et bande podotactile.',
                captions: ['Façade du Senac Londrina Centro', 'Porte principale avec guidage tactile']
            }
        }
    },
    'central-informacoes': {
        thumb: 'assets/images/terreo/central-informacoes-1.webp',
        images: [
            'assets/images/terreo/central-informacoes-1.webp',
            'assets/images/terreo/central-informacoes-2.webp',
            'assets/images/terreo/central-informacoes-3.webp'
        ],
        i18n: {
            'pt-BR': {
                title: 'Central de Informações e Matrículas',
                desc: 'Imagens do caminho com piso tátil até a Central de Informações e Matrículas.',
                captions: ['Entrada da Central de Informações e Matrículas', 'Interior com piso tátil até o atendimento', 'Área de espera e atendimento']
            },
            'zh-CN': {
                title: '信息与注册中心',
                desc: '沿盲道前往信息与注册中心的路线照片。',
                captions: ['信息与注册中心入口', '通往服务台的室内盲道', '等候与咨询区']
            },
            'es': {
                title: 'Centro de Información y Matrículas',
                desc: 'Imágenes del camino con piso táctil hasta la Centro de Información y Matrículas.',
                captions: ['Entrada de la Centro de Información y Matrículas', 'Interior con piso táctil hasta atención', 'Área de espera y atención']
            },
            'en': {
                title: 'Information & Enrollment Center',
                desc: 'Tactile path photos leading to the Information and Enrollment Center.',
                captions: ['Entrance to Information & Enrollment Center', 'Interior tactile path to the counter', 'Waiting and service area']
            },
            'fr': {
                title: 'Centre d’information et d’inscriptions',
                desc: 'Images du parcours podotactile vers le Centre d’information et d’inscriptions.',
                captions: ['Entrée du Centre d’Information', 'Parcours tactile intérieur vers le guichet', 'Espace d’attente et d’accueil']
            }
        }
    },
    'espaco-convivencia': {
        thumb: 'assets/images/terreo/espaco-convivencia-1.webp',
        images: ['assets/images/terreo/espaco-convivencia-2.webp', 'assets/images/terreo/espaco-convivencia-1.webp'],
        i18n: {
            'pt-BR': {
                title: 'Espaço de Convivência',
                desc: 'Imagens do caminho até o Espaço de Convivência no Térreo.',
                captions: ['Acesso próximo à rampa principal', 'Bancos e área coberta do Espaço de Convivência']
            },
            'zh-CN': {
                title: '公共休息区',
                desc: '通往地面层公共休息区的路线图片。',
                captions: ['靠近主坡道的入口方向', '公共休息区座椅与遮阳区']
            },
            'es': {
                title: 'Espacio de Convivencia',
                desc: 'Imágenes del camino hacia el Espacio de Convivencia en Planta Baja.',
                captions: ['Acceso junto a la rampa principal', 'Bancos del Espacio de Convivencia']
            },
            'en': {
                title: 'Lounge / Common Area',
                desc: 'Photos showing the way to the Ground Floor Lounge area.',
                captions: ['Access next to the main ramp', 'Seating area in the Lounge']
            },
            'fr': {
                title: 'Espace de convivialité',
                desc: 'Images du chemin vers l’Espace de convivialité au rez-de-chaussée.',
                captions: ['Accès près de la rampe principale', 'Bancs de l’Espace de convivialité']
            }
        }
    },
    'cantina': {
        thumb: 'assets/images/terreo/cantina-mesas.webp',
        images: ['assets/images/terreo/cantina-caminho.webp', 'assets/images/terreo/cantina-mesas.webp'],
        i18n: {
            'pt-BR': {
                title: 'Cantina / Refeitório',
                desc: 'Imagens do caminho com piso tátil até a Cantina e Refeitório.',
                captions: ['Corredor com piso tátil até a Cantina', 'Mesas do Refeitório e balcão da Cantina']
            },
            'zh-CN': {
                title: '食堂 / 餐厅',
                desc: '沿盲道前往食堂与用餐区的指引图片。',
                captions: ['通往食堂的盲道走廊', '餐厅桌椅与食堂柜台']
            },
            'es': {
                title: 'Cafetería / Comedor',
                desc: 'Imágenes del camino con piso táctil hasta la Cafetería y Comedor.',
                captions: ['Pasillo con piso táctil hacia la Cafetería', 'Mesas del comedor y mostrador']
            },
            'en': {
                title: 'Cafeteria / Dining Area',
                desc: 'Tactile path photos to the Cafeteria and Dining Area.',
                captions: ['Hallway with tactile paving to the Cafeteria', 'Dining tables and cafeteria counter']
            },
            'fr': {
                title: 'Cafétéria / Réfectoire',
                desc: 'Images du parcours podotactile vers la Cafétéria et le Réfectoire.',
                captions: ['Couloir avec guidage tactile vers la cafétéria', 'Tables du réfectoire et comptoir']
            }
        }
    },
    'biblioteca': {
        thumb: 'assets/images/terreo/biblioteca-entrada.webp',
        images: ['assets/images/terreo/biblioteca-entrada.webp', 'assets/images/terreo/biblioteca-porta.webp'],
        i18n: {
            'pt-BR': {
                title: 'Biblioteca',
                desc: 'Imagens do caminho até a Biblioteca no Térreo.',
                captions: ['Corredor e piso tátil na entrada da Biblioteca', 'Porta de acesso à Biblioteca']
            },
            'zh-CN': {
                title: '图书馆',
                desc: '前往地面层图书馆的路线指引图片。',
                captions: ['图书馆入口走廊与盲道', '图书馆玻璃门入口']
            },
            'es': {
                title: 'Biblioteca',
                desc: 'Imágenes del camino hacia la Biblioteca en Planta Baja.',
                captions: ['Pasillo con piso táctil en la entrada', 'Puerta de acceso a la Biblioteca']
            },
            'en': {
                title: 'Library',
                desc: 'Photos guiding you to the Ground Floor Library.',
                captions: ['Hallway and tactile paving at Library entrance', 'Library access door']
            },
            'fr': {
                title: 'Bibliothèque',
                desc: 'Images du chemin vers la Bibliothèque au rez-de-chaussée.',
                captions: ['Couloir et guidage tactile à l’entrée', 'Porte d’accès à la Bibliothèque']
            }
        }
    },
    'sanitarios-terreo': {
        thumb: 'assets/images/terreo/sanitarios-1.webp',
        images: ['assets/images/terreo/sanitarios-2.webp', 'assets/images/terreo/sanitarios-1.webp'],
        i18n: {
            'pt-BR': {
                title: 'Sanitários (Fem / Masc / Acessível)',
                desc: 'Imagens indicando o acesso aos Banheiros Feminino, Masculino e Masculino Acessível.',
                captions: ['Corredor de acesso aos sanitários', 'Placas de sinalização e piso tátil dos banheiros']
            },
            'zh-CN': {
                title: '洗手间（女 / 男 / 无障碍）',
                desc: '地面层女洗手间、男洗手间及无障碍洗手间的指示图片。',
                captions: ['通往洗手间的走廊', '洗手间指示牌与盲道']
            },
            'es': {
                title: 'Baños (Fem / Masc / Accesible)',
                desc: 'Imágenes indicando el acceso a los baños femenino, masculino y accesible.',
                captions: ['Pasillo de acceso a los baños', 'Señalización y piso táctil de los baños']
            },
            'en': {
                title: 'Restrooms (Women / Men / Accessible)',
                desc: 'Photos showing the way to Women’s, Men’s, and Accessible restrooms.',
                captions: ['Restroom access hallway', 'Restroom directional signs and tactile paving']
            },
            'fr': {
                title: 'Toilettes (Femmes / Hommes / Accessible)',
                desc: 'Images indiquant l’accès aux toilettes femmes, hommes et accessibles.',
                captions: ['Couloir d’accès aux toilettes', 'Signalétique et guidage tactile des toilettes']
            }
        }
    },
    'salao-beleza': {
        thumb: 'assets/images/terreo/salao-beleza-1.webp',
        images: ['assets/images/terreo/salao-beleza-1.webp', 'assets/images/terreo/salao-beleza-2.webp'],
        i18n: {
            'pt-BR': {
                title: 'Salão de Beleza Escola (Salas 1 a 3)',
                desc: 'Imagens do caminho até o Salão de Beleza Escola.',
                captions: ['Entrada com piso tátil e placa em Braille', 'Porta de vidro do Salão de Beleza Escola']
            },
            'zh-CN': {
                title: '美容教学沙龙（1至3号室）',
                desc: '前往美容教学沙龙（1至3号室）的指引图片。',
                captions: ['带盲道与盲文铭牌的入口', '美容教学沙龙玻璃门']
            },
            'es': {
                title: 'Salón de Belleza Escuela (Salas 1 a 3)',
                desc: 'Imágenes del camino hacia el Salón de Belleza Escuela.',
                captions: ['Entrada con piso táctil y placa en braille', 'Puerta del Salón de Belleza Escuela']
            },
            'en': {
                title: 'Training Beauty Salon (Rooms 1–3)',
                desc: 'Photos showing the way to the Training Beauty Salon.',
                captions: ['Entrance with tactile paving and Braille sign', 'Training Beauty Salon glass door']
            },
            'fr': {
                title: 'Salon de beauté pédagogique (Salles 1 à 3)',
                desc: 'Images du chemin vers le Salon de beauté pédagogique.',
                captions: ['Entrée avec guidage tactile et plaque Braille', 'Porte vitrée du Salon de beauté pédagogique']
            }
        }
    },
    'laboratorio-optica': {
        thumb: 'assets/images/terreo/optica-1.webp',
        images: ['assets/images/terreo/optica-2.webp', 'assets/images/terreo/optica-1.webp'],
        i18n: {
            'pt-BR': {
                title: 'Ambiente Pedagógico de Óptica (Sala 4)',
                desc: 'Imagens do corredor e porta do Ambiente Pedagógico de Óptica (Sala 4).',
                captions: ['Corredor até o Ambiente Pedagógico de Óptica', 'Porta e placa em Braille - Óptica (Sala 4)']
            },
            'zh-CN': {
                title: '视光教学实验室（4号室）',
                desc: '通往4号视光教学实验室的走廊与门牌图片。',
                captions: ['通往视光教学室的走廊', '门牌与盲文标识 - 视光室（4号室）']
            },
            'es': {
                title: 'Laboratorio Pedagógico de Óptica (Sala 4)',
                desc: 'Imágenes del pasillo y puerta del Ambiente Pedagógico de Óptica.',
                captions: ['Pasillo hacia el Laboratorio de Óptica', 'Puerta y placa en braille - Óptica (Sala 4)']
            },
            'en': {
                title: 'Optics Training Lab (Room 4)',
                desc: 'Photos of the hallway and door for the Optics Training Lab (Room 4).',
                captions: ['Hallway to the Optics Lab', 'Door and Braille sign - Optics (Room 4)']
            },
            'fr': {
                title: 'Laboratoire pédagogique d’optique (Salle 4)',
                desc: 'Images du couloir et de la porte du Laboratoire d’Optique (Salle 4).',
                captions: ['Couloir vers le laboratoire d’optique', 'Porte et plaque Braille - Optique (Salle 4)']
            }
        }
    },
    'cozinha-pedagogica': {
        thumb: 'assets/images/terreo/cozinha-pedagogica-1.webp',
        images: ['assets/images/terreo/cozinha-pedagogica-2.webp', 'assets/images/terreo/cozinha-pedagogica-1.webp'],
        i18n: {
            'pt-BR': {
                title: 'Cozinha Pedagógica (Sala 5)',
                desc: 'Imagens do acesso até a Sala 5 - Cozinha Pedagógica (Cozinha Escola).',
                captions: ['Piso tátil na entrada da Sala 5', 'Porta e placa em Braille da Cozinha Pedagógica']
            },
            'zh-CN': {
                title: '烹饪教学厨房（5号室）',
                desc: '前往5号室烹饪教学厨房的无障碍路线图片。',
                captions: ['5号室入口盲道', '烹饪教学厨房门牌与盲文标识']
            },
            'es': {
                title: 'Cocina Pedagógica (Sala 5)',
                desc: 'Imágenes del acceso hasta la Sala 5 - Cocina Pedagógica.',
                captions: ['Piso táctil en la entrada de la Sala 5', 'Puerta y placa en braille de la Cocina Pedagógica']
            },
            'en': {
                title: 'Training Kitchen (Room 5)',
                desc: 'Access photos to Room 5 - Training Kitchen.',
                captions: ['Tactile paving at Room 5 entrance', 'Door and Braille sign of Training Kitchen']
            },
            'fr': {
                title: 'Cuisine pédagogique (Salle 5)',
                desc: 'Images d’accès à la Salle 5 - Cuisine pédagogique.',
                captions: ['Guidage tactile à l’entrée de la Salle 5', 'Porte et plaque Braille de la Cuisine pédagogique']
            }
        }
    },
    'sala-reunioes': {
        thumb: 'assets/images/terreo/sala-reunioes-2.webp',
        images: [
            'assets/images/terreo/sala-reunioes-1.webp',
            'assets/images/terreo/sala-reunioes-2.webp',
            'assets/images/terreo/sala-reunioes-3.webp'
        ],
        i18n: {
            'pt-BR': {
                title: 'Sala de Reuniões',
                desc: 'Imagens do caminho com piso tátil até a Sala de Reuniões.',
                captions: ['Corredor de acesso à Sala de Reuniões', 'Entrada da Sala de Reuniões com piso tátil', 'Porta e placa em Braille da Sala de Reuniões']
            },
            'zh-CN': {
                title: '会议室',
                desc: '沿盲道前往会议室的路线指引图片。',
                captions: ['通往会议室的走廊', '带盲道的会议室入口', '会议室门与盲文标识']
            },
            'es': {
                title: 'Sala de Reuniones',
                desc: 'Imágenes del camino con piso táctil hasta la Sala de Reuniones.',
                captions: ['Pasillo de acceso a la Sala de Reuniones', 'Entrada con piso táctil', 'Puerta y placa en braille de la Sala de Reuniones']
            },
            'en': {
                title: 'Meeting Room',
                desc: 'Tactile path photos leading to the Meeting Room.',
                captions: ['Hallway to the Meeting Room', 'Meeting Room entrance with tactile paving', 'Door and Braille sign of the Meeting Room']
            },
            'fr': {
                title: 'Salle de réunion',
                desc: 'Images du parcours podotactile vers la Salle de réunion.',
                captions: ['Couloir d’accès à la Salle de réunion', 'Entrée avec guidage tactile', 'Porte et plaque Braille de la Salle de réunion']
            }
        }
    },
    'estacionamento-inferior': {
        thumb: 'assets/images/terreo/estacionamento-inferior-1.webp',
        images: ['assets/images/terreo/estacionamento-inferior-1.webp', 'assets/images/terreo/estacionamento-inferior-2.webp'],
        i18n: {
            'pt-BR': {
                title: 'Estacionamento Inferior',
                desc: 'Imagens da entrada e vagas cobertas do Estacionamento Inferior.',
                captions: ['Portão de entrada e piso tátil na calçada', 'Bicicletário e vagas cobertas com painéis solares']
            },
            'zh-CN': {
                title: '下层停车场',
                desc: '下层停车场入口、自行车停放处及遮阳车位图片。',
                captions: ['入口大门与人行道盲道', '自行车区及太阳能棚车位']
            },
            'es': {
                title: 'Estacionamiento Inferior',
                desc: 'Imágenes de la entrada y lugares cubiertos del Estacionamiento Inferior.',
                captions: ['Portón de entrada y piso táctil en la acera', 'Estacionamiento de bicicletas y área solar']
            },
            'en': {
                title: 'Lower Parking Lot',
                desc: 'Photos of the entrance and covered spaces of the Lower Parking Lot.',
                captions: ['Entrance gate and sidewalk tactile paving', 'Bike rack and solar-covered parking spaces']
            },
            'fr': {
                title: 'Parking inférieur',
                desc: 'Images de l’entrée et des places couvertes du Parking inférieur.',
                captions: ['Portail d’entrée et trottoir podotactile', 'Parc à vélos et places sous ombrières solaires']
            }
        }
    },
    'estacionamento-superior': {
        thumb: 'assets/images/terreo/estacionamento-superior-1.webp',
        images: [
            'assets/images/terreo/estacionamento-superior-1.webp',
            'assets/images/terreo/estacionamento-superior-2.webp',
            'assets/images/terreo/estacionamento-superior-3.webp'
        ],
        i18n: {
            'pt-BR': {
                title: 'Estacionamento Superior',
                desc: 'Imagens do acesso e área coberta do Estacionamento Superior.',
                captions: ['Acesso lateral com piso tátil', 'Pátio do Estacionamento Superior', 'Vagas cobertas do Estacionamento Superior']
            },
            'zh-CN': {
                title: '上层停车场',
                desc: '上层停车场入口及遮阳车位区图片。',
                captions: ['带盲道的侧边入口', '上层停车场通道', '上层停车场遮阳车位']
            },
            'es': {
                title: 'Estacionamiento Superior',
                desc: 'Imágenes del acceso y área cubierta del Estacionamiento Superior.',
                captions: ['Acceso lateral con piso táctil', 'Patio del Estacionamiento Superior', 'Plazas cubiertas del Estacionamiento Superior']
            },
            'en': {
                title: 'Upper Parking Lot',
                desc: 'Photos of the access and covered area of the Upper Parking Lot.',
                captions: ['Side access with tactile paving', 'Upper Parking Lot courtyard', 'Covered parking spaces']
            },
            'fr': {
                title: 'Parking supérieur',
                desc: 'Images de l’accès et de la zone couverte du Parking supérieur.',
                captions: ['Accès latéral avec bande tactile', 'Cour du Parking supérieur', 'Places couvertes du Parking supérieur']
            }
        }
    },

    // === 1º ANDAR ===
    'andar1-sala-6': {
        thumb: 'assets/images/andar1/sala-6-hardware.webp',
        images: ['assets/images/andar1/sala-6-hardware.webp'],
        i18n: {
            'pt-BR': {
                title: 'Sala 6 - Informática / Hardware',
                desc: 'Localização da Sala 6 - Ambiente Pedagógico de Informática/Hardware no 1º Andar.',
                captions: ['Porta e placa em Braille da Sala 6 - Informática/Hardware']
            },
            'zh-CN': {
                title: '6号教室 - 计算机与硬件',
                desc: '1楼6号计算机与硬件教学教室位置。',
                captions: ['6号教室门与盲文标识（计算机/硬件）']
            },
            'es': {
                title: 'Sala 6 - Informática / Hardware',
                desc: 'Ubicación de la Sala 6 - Ambiente Pedagógico de Informática/Hardware en el 1er Piso.',
                captions: ['Puerta y placa en braille de la Sala 6 - Informática/Hardware']
            },
            'en': {
                title: 'Room 6 - IT / Hardware Lab',
                desc: 'Location of Room 6 - IT / Hardware Lab on the 1st Floor.',
                captions: ['Door and Braille sign for Room 6 - IT / Hardware']
            },
            'fr': {
                title: 'Salle 6 - Informatique / Matériel',
                desc: 'Emplacement de la Salle 6 - Informatique/Matériel au 1er étage.',
                captions: ['Porte et plaque Braille de la Salle 6 - Informatique/Matériel']
            }
        }
    },
    'andar1-sala-7': {
        thumb: 'assets/images/andar1/sala-7-informatica.webp',
        images: ['assets/images/andar1/sala-7-informatica.webp'],
        i18n: {
            'pt-BR': {
                title: 'Sala 7 - Informática',
                desc: 'Localização da Sala 7 - Ambiente Pedagógico de Informática no 1º Andar.',
                captions: ['Porta e placa em Braille da Sala 7 - Informática']
            },
            'zh-CN': {
                title: '7号教室 - 计算机教学室',
                desc: '1楼7号计算机教学教室位置。',
                captions: ['7号教室门与盲文标识']
            },
            'es': {
                title: 'Sala 7 - Informática',
                desc: 'Ubicación de la Sala 7 - Ambiente Pedagógico de Informática en el 1er Piso.',
                captions: ['Puerta y placa en braille de la Sala 7 - Informática']
            },
            'en': {
                title: 'Room 7 - IT Lab',
                desc: 'Location of Room 7 - IT Lab on the 1st Floor.',
                captions: ['Door and Braille sign for Room 7 - IT Lab']
            },
            'fr': {
                title: 'Salle 7 - Informatique',
                desc: 'Emplacement de la Salle 7 - Informatique au 1er étage.',
                captions: ['Porte et plaque Braille de la Salle 7 - Informatique']
            }
        }
    },
    'andar1-sala-8': {
        thumb: 'assets/images/andar1/sala-8-informatica.webp',
        images: ['assets/images/andar1/sala-8-informatica.webp'],
        i18n: {
            'pt-BR': {
                title: 'Sala 8 - Informática',
                desc: 'Corredor do 1º Andar indicando a Sala 8 - Ambiente Pedagógico de Informática.',
                captions: ['Corredor com piso tátil e Sala 8 à esquerda']
            },
            'zh-CN': {
                title: '8号教室 - 计算机教学室',
                desc: '1楼走廊左侧8号计算机教学教室位置。',
                captions: ['带盲道的1楼走廊及左侧8号教室']
            },
            'es': {
                title: 'Sala 8 - Informática',
                desc: 'Pasillo del 1er Piso indicando la Sala 8 - Ambiente Pedagógico de Informática.',
                captions: ['Pasillo con piso táctil y Sala 8 a la izquierda']
            },
            'en': {
                title: 'Room 8 - IT Lab',
                desc: '1st Floor hallway showing Room 8 - IT Lab.',
                captions: ['Hallway with tactile paving and Room 8 on the left']
            },
            'fr': {
                title: 'Salle 8 - Informatique',
                desc: 'Couloir du 1er étage indiquant la Salle 8 - Informatique.',
                captions: ['Couloir avec guidage tactile et Salle 8 à gauche']
            }
        }
    },
    'andar1-salas-9-10': {
        thumb: 'assets/images/andar1/salas-9-10-corredor.webp',
        images: ['assets/images/andar1/salas-9-10-corredor.webp', 'assets/images/andar1/sala-9-informatica.webp'],
        i18n: {
            'pt-BR': {
                title: 'Salas 9 e 10 - Informática',
                desc: 'Imagens do corredor de acesso às Salas 9 e 10 no 1º Andar.',
                captions: ['Corredor com piso tátil entre a Sala 10 (esq.) e Sala 9 (dir.)', 'Porta e placa em Braille da Sala 9 - Informática']
            },
            'zh-CN': {
                title: '9号和10号教室 - 计算机',
                desc: '1楼9号和10号计算机教学教室位置指引。',
                captions: ['走廊盲道：左侧10号教室，右侧9号教室', '9号计算机教室门与盲文标识']
            },
            'es': {
                title: 'Salas 9 y 10 - Informática',
                desc: 'Imágenes del pasillo de acceso a las Salas 9 y 10 en el 1er Piso.',
                captions: ['Pasillo con piso táctil entre Sala 10 (izq.) y Sala 9 (der.)', 'Puerta y placa en braille de la Sala 9']
            },
            'en': {
                title: 'Rooms 9 & 10 - IT Labs',
                desc: 'Hallway photos leading to Rooms 9 and 10 on the 1st Floor.',
                captions: ['Hallway with tactile paving between Room 10 (left) and Room 9 (right)', 'Room 9 - IT Lab door and Braille sign']
            },
            'fr': {
                title: 'Salles 9 et 10 - Informatique',
                desc: 'Images du couloir d’accès aux Salles 9 et 10 au 1er étage.',
                captions: ['Couloir tactile entre Salle 10 (gauche) et Salle 9 (droite)', 'Porte et plaque Braille de la Salle 9']
            }
        }
    },
    'andar1-apoio-discente': {
        thumb: 'assets/images/andar1/nucleo-apoio-discente.webp',
        images: ['assets/images/andar1/nucleo-apoio-discente.webp'],
        i18n: {
            'pt-BR': {
                title: 'Núcleo de Apoio Discente',
                desc: 'Localização do Núcleo de Apoio Discente no corredor do 1º Andar.',
                captions: ['Entrada e placa em Braille do Núcleo de Apoio Discente']
            },
            'zh-CN': {
                title: '学生支持中心',
                desc: '1楼走廊上的学生支持中心位置。',
                captions: ['学生支持中心入口与盲文标识']
            },
            'es': {
                title: 'Núcleo de Apoyo al Estudiante',
                desc: 'Ubicación del Núcleo de Apoyo al Estudiante en el 1er Piso.',
                captions: ['Entrada y placa en braille del Núcleo de Apoyo al Estudiante']
            },
            'en': {
                title: 'Student Support Center',
                desc: 'Location of the Student Support Center on the 1st Floor.',
                captions: ['Entrance and Braille sign for the Student Support Center']
            },
            'fr': {
                title: 'Centre de soutien étudiant',
                desc: 'Emplacement du Centre de soutien étudiant au 1er étage.',
                captions: ['Entrée et plaque Braille du Centre de soutien étudiant']
            }
        }
    },
    'andar1-elevador-escadas': {
        thumb: 'assets/images/andar1/elevador-escadas.webp',
        images: ['assets/images/andar1/elevador-escadas.webp'],
        i18n: {
            'pt-BR': {
                title: 'Elevador e Escadas (1º Andar)',
                desc: 'Acesso ao elevador e às escadas no hall do 1º Andar.',
                captions: ['Elevador, piso tátil e escadas do 1º Andar']
            },
            'zh-CN': {
                title: '1楼电梯与楼梯',
                desc: '1楼大厅电梯与楼梯口位置。',
                captions: ['1楼电梯、盲道及楼梯入口']
            },
            'es': {
                title: 'Ascensor y Escaleras (1er Piso)',
                desc: 'Acceso al ascensor y escaleras en el 1er Piso.',
                captions: ['Ascensor, piso táctil y escaleras del 1er Piso']
            },
            'en': {
                title: 'Elevator & Stairs (1st Floor)',
                desc: 'Access to the elevator and stairs in the 1st Floor lobby.',
                captions: ['Elevator, tactile paving, and stairs on the 1st Floor']
            },
            'fr': {
                title: 'Ascenseur et Escaliers (1er étage)',
                desc: 'Accès à l’ascenseur et aux escaliers au 1er étage.',
                captions: ['Ascenseur, guidage tactile et escaliers du 1er étage']
            }
        }
    },

    // === 2º ANDAR ===
    'andar2-sinalizacao': {
        thumb: 'assets/images/andar2/placa-indicativa.webp',
        images: ['assets/images/andar2/placa-indicativa.webp'],
        i18n: {
            'pt-BR': {
                title: 'Sinalização e Acesso (2º Andar)',
                desc: 'Placa indicativa do 2º Andar: Salas 11 e 12 à direita, Elevador à direita, Salas 13 a 15 à esquerda e Sanitários.',
                captions: ['Placa indicativa do 2º Andar']
            },
            'zh-CN': {
                title: '2楼指示牌与通道',
                desc: '2楼导向牌：右侧为11和12号教室及电梯，左侧为13至15号教室，另有洗手间指示。',
                captions: ['2楼楼层指示牌']
            },
            'es': {
                title: 'Señalización y Acceso (2do Piso)',
                desc: 'Placa indicativa del 2do Piso: Salas 11 y 12 y Ascensor a la derecha; Salas 13 a 15 a la izquierda y Baños.',
                captions: ['Placa indicativa del 2do Piso']
            },
            'en': {
                title: 'Signage & Access (2nd Floor)',
                desc: '2nd Floor directory sign: Rooms 11–12 & Elevator right, Rooms 13–15 left, plus Restrooms.',
                captions: ['2nd Floor directional sign']
            },
            'fr': {
                title: 'Signalétique et Accès (2e étage)',
                desc: 'Panneau du 2e étage : Salles 11–12 et Ascenseur à droite, Salles 13–15 à gauche et Toilettes.',
                captions: ['Panneau indicateur du 2e étage']
            }
        }
    },
    'andar2-coordenacao': {
        thumb: 'assets/images/andar2/coordenacao-cursos.webp',
        images: ['assets/images/andar2/coordenacao-cursos.webp', 'assets/images/andar2/placa-indicativa.webp'],
        i18n: {
            'pt-BR': {
                title: 'Coordenação de Cursos (2º Andar)',
                desc: 'Acesso à sala de Coordenação de Cursos no 2º Andar.',
                captions: ['Porta e placa em Braille da Coordenação de Cursos', 'Placa de orientação do 2º Andar']
            },
            'zh-CN': {
                title: '课程协调室（2楼）',
                desc: '2楼课程协调室入口位置。',
                captions: ['课程协调室门与盲文标识', '2楼导向指示牌']
            },
            'es': {
                title: 'Coordinación de Cursos (2do Piso)',
                desc: 'Acceso a la sala de Coordinación de Cursos en el 2do Piso.',
                captions: ['Puerta y placa en braille de Coordinación de Cursos', 'Placa de orientación del 2do Piso']
            },
            'en': {
                title: 'Course Coordination (2nd Floor)',
                desc: 'Access to the Course Coordination office on the 2nd Floor.',
                captions: ['Course Coordination door and Braille sign', '2nd Floor directional sign']
            },
            'fr': {
                title: 'Coordination des cours (2e étage)',
                desc: 'Accès au bureau de Coordination des cours au 2e étage.',
                captions: ['Porte et plaque Braille de la Coordination', 'Panneau d’orientation du 2e étage']
            }
        }
    },
    'andar2-salas-11-12': {
        thumb: 'assets/images/andar2/sala-11.webp',
        images: ['assets/images/andar2/sala-11.webp', 'assets/images/andar2/sala-12.webp', 'assets/images/andar2/placa-indicativa.webp'],
        i18n: {
            'pt-BR': {
                title: 'Salas 11 e 12 - Ambientes Pedagógicos',
                desc: 'Localização das Salas 11 e 12 (Ambientes Pedagógicos Convencionais) no 2º Andar.',
                captions: ['Sala 11 - Ambiente Pedagógico Convencional', 'Sala 12 - Ambiente Pedagógico Convencional', 'Placa indicativa: Salas 11 e 12 à direita']
            },
            'zh-CN': {
                title: '11号和12号教室 - 常规教学室',
                desc: '2楼11号和12号常规教学教室位置指引。',
                captions: ['11号常规教学教室', '12号常规教学教室', '导向牌：11与12号教室在右侧']
            },
            'es': {
                title: 'Salas 11 y 12 - Ambientes Pedagógicos',
                desc: 'Ubicación de las Salas 11 y 12 en el 2do Piso.',
                captions: ['Sala 11 - Ambiente Pedagógico Convencional', 'Sala 12 - Ambiente Pedagógico Convencional', 'Placa indicativa: Salas 11 y 12 a la derecha']
            },
            'en': {
                title: 'Rooms 11 & 12 - Classrooms',
                desc: 'Location of Rooms 11 and 12 (Conventional Classrooms) on the 2nd Floor.',
                captions: ['Room 11 - Conventional Classroom', 'Room 12 - Conventional Classroom', 'Directional sign: Rooms 11 & 12 to the right']
            },
            'fr': {
                title: 'Salles 11 et 12 - salles de cours',
                desc: 'Emplacement des Salles 11 et 12 au 2e étage.',
                captions: ['Salle 11 - salle de cours', 'Salle 12 - salle de cours', 'Panneau : Salles 11 et 12 à droite']
            }
        }
    },
    'andar2-salas-13-14': {
        thumb: 'assets/images/andar2/sala-13.webp',
        images: ['assets/images/andar2/sala-13.webp', 'assets/images/andar2/sala-14.webp', 'assets/images/andar2/placa-indicativa.webp'],
        i18n: {
            'pt-BR': {
                title: 'Salas 13 e 14 - Ambientes Pedagógicos',
                desc: 'Localização das Salas 13 e 14 (Ambientes Pedagógicos Convencionais) no 2º Andar.',
                captions: ['Sala 13 - Ambiente Pedagógico Convencional', 'Sala 14 - Ambiente Pedagógico Convencional', 'Placa indicativa: Salas 13 a 15 à esquerda']
            },
            'zh-CN': {
                title: '13号和14号教室 - 常规教学室',
                desc: '2楼13号和14号常规教学教室位置指引。',
                captions: ['13号常规教学教室', '14号常规教学教室', '导向牌：13至15号教室在左侧']
            },
            'es': {
                title: 'Salas 13 y 14 - Ambientes Pedagógicos',
                desc: 'Ubicación de las Salas 13 y 14 en el 2do Piso.',
                captions: ['Sala 13 - Ambiente Pedagógico Convencional', 'Sala 14 - Ambiente Pedagógico Convencional', 'Placa indicativa: Salas 13 a 15 a la izquierda']
            },
            'en': {
                title: 'Rooms 13 & 14 - Classrooms',
                desc: 'Location of Rooms 13 and 14 (Conventional Classrooms) on the 2nd Floor.',
                captions: ['Room 13 - Conventional Classroom', 'Room 14 - Conventional Classroom', 'Directional sign: Rooms 13 to 15 to the left']
            },
            'fr': {
                title: 'Salles 13 et 14 - salles de cours',
                desc: 'Emplacement des Salles 13 et 14 au 2e étage.',
                captions: ['Salle 13 - salle de cours', 'Salle 14 - salle de cours', 'Panneau : Salles 13 à 15 à gauche']
            }
        }
    },
    'andar2-sala-15': {
        thumb: 'assets/images/andar2/sala-15-estetica.webp',
        images: ['assets/images/andar2/sala-15-estetica.webp', 'assets/images/andar2/placa-indicativa.webp'],
        i18n: {
            'pt-BR': {
                title: 'Sala 15 - Ambiente Pedagógico de Estética',
                desc: 'Localização da Sala 15 - Ambiente Pedagógico de Estética no 2º Andar.',
                captions: ['Porta e placa em Braille da Sala 15 - Estética', 'Placa indicativa: Salas 13 a 15 à esquerda']
            },
            'zh-CN': {
                title: '15号教室 - 美学教学室',
                desc: '2楼15号美学教学室位置指引。',
                captions: ['15号美学教学室门与盲文标识', '导向牌：13至15号教室在左侧']
            },
            'es': {
                title: 'Sala 15 - Ambiente Pedagógico de Estética',
                desc: 'Ubicación de la Sala 15 - Ambiente Pedagógico de Estética en el 2do Piso.',
                captions: ['Puerta y placa en braille de la Sala 15 - Estética', 'Placa indicativa: Salas 13 a 15 a la izquierda']
            },
            'en': {
                title: 'Room 15 - Aesthetics Lab',
                desc: 'Location of Room 15 - Aesthetics Lab on the 2nd Floor.',
                captions: ['Door and Braille sign for Room 15 - Aesthetics', 'Directional sign: Rooms 13 to 15 to the left']
            },
            'fr': {
                title: 'Salle 15 - Salle Pédagogique d’Esthétique',
                desc: 'Emplacement de la Salle 15 - Esthétique au 2e étage.',
                captions: ['Porte et plaque Braille de la Salle 15 - Esthétique', 'Panneau : Salles 13 à 15 à gauche']
            }
        }
    },

    // === 3º ANDAR ===
    'andar3-auditorio': {
        thumb: 'assets/images/andar3/auditorio.webp',
        images: ['assets/images/andar3/auditorio.webp'],
        i18n: {
            'pt-BR': {
                title: 'Auditório (120 lugares)',
                desc: 'Entrada do Auditório (capacidade 120 pessoas) e placa indicativa do 3º Andar.',
                captions: ['Auditório e placa indicativa: Sala 16, Auditório, Elevador, Sala 17 e Sanitário']
            },
            'zh-CN': {
                title: '大礼堂（可容纳120人）',
                desc: '3楼大礼堂入口（容纳120人）及楼层指示牌。',
                captions: ['大礼堂入口与3楼指示牌（16号室、礼堂、电梯、17号室、洗手间）']
            },
            'es': {
                title: 'Auditorio (120 plazas)',
                desc: 'Entrada del Auditorio (capacidad 120 personas) y placa indicativa del 3er Piso.',
                captions: ['Auditorio y placa indicativa del 3er Piso']
            },
            'en': {
                title: 'Auditorium (120 seats)',
                desc: 'Auditorium entrance (120-person capacity) and 3rd Floor directional sign.',
                captions: ['Auditorium and 3rd Floor directory sign']
            },
            'fr': {
                title: 'Auditorium (120 places)',
                desc: 'Entrée de l’Auditorium (capacité 120 personnes) et panneau du 3e étage.',
                captions: ['Auditorium et panneau indicateur du 3e étage']
            }
        }
    },
    'andar3-sala-17': {
        thumb: 'assets/images/andar3/sala-17.webp',
        images: ['assets/images/andar3/sala-17.webp', 'assets/images/andar3/auditorio.webp'],
        i18n: {
            'pt-BR': {
                title: 'Sala 17 - Ambiente Pedagógico',
                desc: 'Localização da Sala 17 - Ambiente Pedagógico Convencional no 3º Andar.',
                captions: ['Porta e placa em Braille da Sala 17', 'Placa indicativa: Sala 17 à esquerda']
            },
            'zh-CN': {
                title: '17号教室 - 常规教学室',
                desc: '3楼17号常规教学教室位置指引。',
                captions: ['17号教室门与盲文标识', '指示牌：17号教室在左侧']
            },
            'es': {
                title: 'Sala 17 - Ambiente Pedagógico',
                desc: 'Ubicación de la Sala 17 - Ambiente Pedagógico Convencional en el 3er Piso.',
                captions: ['Puerta y placa en braille de la Sala 17', 'Placa indicativa: Sala 17 a la izquierda']
            },
            'en': {
                title: 'Room 17 - Classroom',
                desc: 'Location of Room 17 - Conventional Classroom on the 3rd Floor.',
                captions: ['Door and Braille sign for Room 17', 'Directional sign: Room 17 to the left']
            },
            'fr': {
                title: 'Salle 17 - salle de cours',
                desc: 'Emplacement de la Salle 17 au 3e étage.',
                captions: ['Porte et plaque Braille de la Salle 17', 'Panneau : Salle 17 à gauche']
            }
        }
    },
    'andar3-coordenacao': {
        thumb: 'assets/images/andar3/coordenacao-cursos.webp',
        images: ['assets/images/andar3/coordenacao-cursos.webp'],
        i18n: {
            'pt-BR': {
                title: 'Coordenação de Cursos (3º Andar)',
                desc: 'Porta e identificação em Braille da Coordenação de Cursos no 3º Andar.',
                captions: ['Coordenação de Cursos - 3º Andar']
            },
            'zh-CN': {
                title: '课程协调室（3楼）',
                desc: '3楼课程协调室门与盲文标识。',
                captions: ['课程协调室 - 3楼']
            },
            'es': {
                title: 'Coordinación de Cursos (3er Piso)',
                desc: 'Puerta e identificación en braille de Coordinación de Cursos en el 3er Piso.',
                captions: ['Coordinación de Cursos - 3er Piso']
            },
            'en': {
                title: 'Course Coordination (3rd Floor)',
                desc: 'Door and Braille sign for Course Coordination on the 3rd Floor.',
                captions: ['Course Coordination - 3rd Floor']
            },
            'fr': {
                title: 'Coordination des cours (3e étage)',
                desc: 'Porte et plaque Braille de la Coordination des cours au 3e étage.',
                captions: ['Coordination des cours - 3e étage']
            }
        }
    },
    'andar3-elevador': {
        thumb: 'assets/images/andar3/elevador.webp',
        images: ['assets/images/andar3/elevador.webp', 'assets/images/andar3/acesso-escada.webp'],
        i18n: {
            'pt-BR': {
                title: 'Elevador e Acesso (3º Andar)',
                desc: 'Acesso pelo Elevador e porta da escada no 3º Andar.',
                captions: ['Elevador do 3º Andar com identificação em Braille', 'Porta de acesso pelas escadas - 3º Andar']
            },
            'zh-CN': {
                title: '3楼电梯与楼梯入口',
                desc: '3楼电梯及楼梯出入口位置。',
                captions: ['带盲文标识的3楼电梯', '3楼楼梯出入口']
            },
            'es': {
                title: 'Ascensor y Acceso (3er Piso)',
                desc: 'Acceso por el Ascensor y puerta de la escalera en el 3er Piso.',
                captions: ['Ascensor del 3er Piso con identificación en braille', 'Puerta de acceso por las escaleras - 3er Piso']
            },
            'en': {
                title: 'Elevator & Stair Access (3rd Floor)',
                desc: 'Elevator and stair access door on the 3rd Floor.',
                captions: ['3rd Floor elevator with Braille sign', 'Stairwell access door - 3rd Floor']
            },
            'fr': {
                title: 'Ascenseur et Accès (3e étage)',
                desc: 'Accès par l’ascenseur et porte de l’escalier au 3e étage.',
                captions: ['Ascenseur du 3e étage avec plaque Braille', 'Porte d’accès par l’escalier - 3e étage']
            }
        }
    }
};

const screens = Array.from(document.querySelectorAll('.screen')) as HTMLElement[];
const talkbackLive = document.getElementById('talkback-live') as HTMLElement | null;
const locationHint = document.getElementById('location-hint') as HTMLElement | null;

let currentLang: LangCode = 'pt-BR';
let currentScreen: string = 'home';
let previousScreen: string = 'mapa';
let currentLocationKey: string | null = null;
let fontScale: number = 1;
let modalZoom: number = 1;
const MIN_FONT = 0.8;
const MAX_FONT = 2.5;
const clampFont = (v: number): number => Math.min(Math.max(v, MIN_FONT), MAX_FONT);

function t(): TranslatedStrings {
    return I18N[currentLang];
}

function normalizeScreenId(screenId: string): string {
    if (screenId === 'térreo') return 'terreo';
    return screenId;
}

function playTalkback(message: string): void {
    const safeMessage = message || '';
    if (talkbackLive && safeMessage) {
        talkbackLive.textContent = '';
        window.setTimeout(() => {
            if (talkbackLive) talkbackLive.textContent = safeMessage;
        }, 20);
    }
}

function formatFontPercent(scale: number): string {
    const pct = scale * 100;
    if (pct >= 10) return `${Math.round(pct)}%`;
    if (pct >= 1) return `${pct.toFixed(1)}%`;
    return `${pct.toFixed(2)}%`;
}

function applyFontScale(): void {
    document.documentElement.style.fontSize = `${(fontScale * 100).toFixed(4)}%`;
    const resetBtn = document.getElementById('btn-font-reset');
    if (resetBtn) {
        resetBtn.textContent = formatFontPercent(fontScale);
        resetBtn.setAttribute('aria-label', `${formatFontPercent(fontScale)} - ${t().resetFontAria}`);
    }
    try {
        localStorage.setItem('au_ajuda_font_scale', String(fontScale));
    } catch {
        // ignore storage restrictions
    }
}

function setLocationHintForScreen(screenId: string): void {
    if (!locationHint) return;
    const strings = t();
    if (screenId === 'mapa') locationHint.textContent = strings.mapHintDefault;
    else if (screenId === 'terreo') locationHint.textContent = strings.mapHintTerreo;
    else if (screenId === 'andar1') locationHint.textContent = strings.mapHintAndar1;
    else if (screenId === 'andar2') locationHint.textContent = strings.mapHintAndar2;
    else if (screenId === 'andar3') locationHint.textContent = strings.mapHintAndar3;
}

function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function renderMediaScreen(locationKey: string): void {
    const data = locationDB[locationKey];
    if (!data) return;

    const strings = t();
    const localized = data.i18n[currentLang];
    const titleEl = document.getElementById('video-titulo-local');
    const descEl = document.getElementById('video-desc');
    const thumbEl = document.getElementById('video-thumb') as HTMLImageElement | null;
    const mediaContainer = document.querySelector('.media-video-item');

    const isVideo = Boolean(data.videoSrc);

    if (titleEl) {
        titleEl.textContent = isVideo ? localized.title : `${strings.howToGetPrefix} ${localized.title}`;
    }
    if (descEl) {
        descEl.textContent = localized.desc;
    }
    if (thumbEl) {
        thumbEl.src = data.thumb;
        thumbEl.alt = localized.title;
        thumbEl.dataset.zoomScale = '1';
        thumbEl.style.transform = 'scale(1)';
    }

    if (mediaContainer) {
        if (isVideo && data.videoSrc) {
            mediaContainer.innerHTML = `
                <video id="video-player" controls preload="metadata" poster="${escapeHtml(data.thumb)}">
                    <source id="video-source" src="${encodeURI(data.videoSrc)}" type="video/mp4">
                    ${escapeHtml(strings.videoUnsupported)}
                </video>
            `;
        } else if (data.images && data.images.length > 0) {
            const cardsHtml = data.images.map((imgSrc, index) => {
                const caption = localized.captions?.[index] || `${localized.title} (${index + 1})`;
                return `
                    <div class="section-image-card">
                        <div class="section-image-wrapper zoomable-container">
                            <img class="image-player zoomable-img"
                                 src="${escapeHtml(imgSrc)}"
                                 alt="${escapeHtml(caption)}"
                                 loading="lazy">
                            <div class="zoom-controls">
                                <button type="button" class="zoom-action-btn" data-zoom="1.2" aria-label="${escapeHtml(strings.zoomInAria)}">${escapeHtml(strings.zoomIn)}</button>
                                <button type="button" class="zoom-action-btn" data-zoom="0.8" aria-label="${escapeHtml(strings.zoomOutAria)}">${escapeHtml(strings.zoomOut)}</button>
                            </div>
                        </div>
                        <p class="image-caption">${escapeHtml(caption)}</p>
                    </div>
                `;
            }).join('');

            mediaContainer.innerHTML = `<div class="section-images-list">${cardsHtml}</div>`;
        }
    }
}

function makeImagesOperable(): void {
    document.querySelectorAll<HTMLImageElement>('.image-player').forEach((img) => {
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-haspopup', 'dialog');
        img.title = t().openImageAria;
    });
}

function applyLanguage(lang: LangCode, announce: boolean = true): void {
    currentLang = lang;
    const strings = t();

    document.documentElement.lang = lang;
    document.title = strings.pageTitle;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        const el = btn as HTMLButtonElement;
        const active = el.dataset.lang === lang;
        el.classList.toggle('active', active);
        el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = (el as HTMLElement).dataset.i18n as keyof TranslatedStrings | undefined;
        if (key && strings[key]) {
            el.textContent = strings[key];
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = (el as HTMLElement).dataset.i18nHtml as keyof TranslatedStrings | undefined;
        if (key && strings[key]) {
            el.innerHTML = strings[key];
        }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const key = (el as HTMLElement).dataset.i18nAria as keyof TranslatedStrings | undefined;
        if (key && strings[key]) {
            el.setAttribute('aria-label', strings[key]);
        }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const key = (el as HTMLElement).dataset.i18nAlt as keyof TranslatedStrings | undefined;
        if (key && strings[key]) {
            el.setAttribute('alt', strings[key]);
        }
    });

    setLocationHintForScreen(currentScreen);

    if (currentLocationKey) {
        renderMediaScreen(currentLocationKey);
    }
    makeImagesOperable();
    applyFontScale();

    try {
        localStorage.setItem('au_ajuda_lang', lang);
    } catch {
        // ignore storage restrictions
    }

    if (announce) {
        playTalkback(strings.pageTitle);
    }
}

function resetAllImageZooms(): void {
    document.querySelectorAll('.zoomable-img').forEach((imgEl) => {
        const img = imgEl as HTMLImageElement;
        img.dataset.zoomScale = '1';
        img.style.transform = 'scale(1)';
    });
}

function pauseActiveVideos(): void {
    document.querySelectorAll('#video video').forEach((videoEl) => {
        const vid = videoEl as HTMLVideoElement;
        if (!vid.paused) {
            vid.pause();
        }
    });
}

function focusHeading(screenId: string): void {
    const heading = document.querySelector<HTMLElement>(`#${normalizeScreenId(screenId)} h2`);
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus();
}

function goTo(rawScreenId: string): void {
    const screenId = normalizeScreenId(rawScreenId);
    const targetScreen = document.getElementById(screenId);
    if (!targetScreen) return;

    if (currentScreen === 'video' && screenId !== 'video') {
        pauseActiveVideos();
    }

    if (screenId === 'video' && currentScreen !== 'video') {
        previousScreen = currentScreen;
    }

    screens.forEach((screen) => {
        screen.classList.remove('active');
        screen.setAttribute('aria-hidden', 'true');
    });

    targetScreen.classList.add('active');
    targetScreen.setAttribute('aria-hidden', 'false');
    currentScreen = screenId;

    document.querySelectorAll('.side-btn, .nav-btn').forEach((button) => {
        const el = button as HTMLElement;
        const isActive = el.dataset.target === screenId;
        el.classList.toggle('active', isActive);
        if (isActive) el.setAttribute('aria-current', 'page');
        else el.removeAttribute('aria-current');
    });

    setLocationHintForScreen(screenId);

    resetAllImageZooms();
}

function showMedia(locationKey: string): void {
    if (!locationDB[locationKey]) return;
    currentLocationKey = locationKey;
    renderMediaScreen(locationKey);
    makeImagesOperable();
    goTo('video');
    focusHeading('video');
}

function zoomContainerImage(button: HTMLElement): void {
    const container = button.closest('.zoomable-container');
    const img = container?.querySelector('.zoomable-img') as HTMLImageElement | null;
    if (!img) return;

    const factor = Number(button.dataset.zoom || 1);
    const current = Number(img.dataset.zoomScale || '1');
    const next = Math.min(Math.max(current * factor, 0.3), 5);
    img.dataset.zoomScale = String(next);
    img.style.transform = `scale(${next})`;
    playTalkback(`${t().imageZoomMsg} ${next.toFixed(1)}x`);
}

function setupImageModal(): void {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('expanded-image') as HTMLImageElement | null;
    const closeModalBtn = document.getElementById('close-modal');
    const modalZoomIn = document.getElementById('modal-zoom-in');
    const modalZoomOut = document.getElementById('modal-zoom-out');
    const modalZoomReset = document.getElementById('modal-zoom-reset');

    if (!modal || !modalImg || !closeModalBtn) return;

    const applyModalZoom = (nextZoom: number): void => {
        modalZoom = Math.min(Math.max(nextZoom, 0.3), 5);
        modalImg.style.transform = `scale(${modalZoom})`;
    };

    const shell = document.querySelector<HTMLElement>('.app-shell');
    let opener: HTMLElement | null = null;

    const closeModal = (): void => {
        if (shell) shell.inert = false;
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        applyModalZoom(1);
        opener?.focus();
        playTalkback(t().modalClosedMsg);
    };

    document.body.addEventListener('click', (e) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;

        if (target.classList.contains('image-player')) {
            const img = target as HTMLImageElement;
            modalImg.src = img.src;
            modalImg.alt = img.alt;
            applyModalZoom(1);
            modal.classList.add('show');
            modal.setAttribute('aria-hidden', 'false');
            opener = img;
            if (shell) shell.inert = true;
            closeModalBtn.focus();
            playTalkback(t().modalOpenedMsg);
        }
    });

    closeModalBtn.addEventListener('click', closeModal);
    modalZoomIn?.addEventListener('click', () => applyModalZoom(modalZoom * 1.25));
    modalZoomOut?.addEventListener('click', () => applyModalZoom(modalZoom * 0.8));
    modalZoomReset?.addEventListener('click', () => applyModalZoom(1));

    modal.addEventListener('click', (e) => {
        if (e.target === modal || (e.target as HTMLElement).classList.contains('modal-image-stage')) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        const target = e.target as HTMLElement;
        if ((e.key === 'Enter' || e.key === ' ') && target.classList.contains('image-player')) {
            e.preventDefault();
            target.click();
        }
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
}

function bindEvents(): void {
    document.querySelectorAll('[data-target]').forEach((button) => {
        button.addEventListener('click', () => {
            const target = (button as HTMLElement).dataset.target;
            if (target) {
                goTo(target);
                focusHeading(target);
            }
        });
    });

    document.querySelectorAll('.lang-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const lang = (button as HTMLElement).dataset.lang as LangCode | undefined;
            if (lang && I18N[lang]) {
                applyLanguage(lang, true);
            }
        });
    });

    // Delegated handler for zoom buttons on #home and all dynamic section images
    document.addEventListener('click', (e) => {
        const target = e.target as HTMLElement | null;
        const zoomBtn = target?.closest('.zoom-action-btn') as HTMLElement | null;
        if (zoomBtn) {
            e.stopPropagation();
            zoomContainerImage(zoomBtn);
        }
    });

    document.querySelectorAll('.location-card[data-location]').forEach((button) => {
        button.addEventListener('click', () => {
            const locationKey = (button as HTMLElement).dataset.location;
            if (locationKey) {
                showMedia(locationKey);
            }
        });
    });

    const btnVoltarAndar = document.getElementById('btn-voltar-andar');
    btnVoltarAndar?.addEventListener('click', () => {
        goTo(previousScreen);
        focusHeading(previousScreen);
    });

    // Unlimited incremental typography controls (both directions)
    const zoomInBtn = document.getElementById('btn-zoom-in');
    const zoomOutBtn = document.getElementById('btn-zoom-out');
    const fontResetBtn = document.getElementById('btn-font-reset');

    zoomInBtn?.addEventListener('click', () => {
        fontScale = clampFont(fontScale * 1.15);
        applyFontScale();
        playTalkback(`${t().fontIncreasedMsg} ${formatFontPercent(fontScale)}`);
    });

    zoomOutBtn?.addEventListener('click', () => {
        fontScale = clampFont(fontScale / 1.15);
        applyFontScale();
        playTalkback(`${t().fontDecreasedMsg} ${formatFontPercent(fontScale)}`);
    });

    fontResetBtn?.addEventListener('click', () => {
        fontScale = 1;
        applyFontScale();
        playTalkback(t().fontResetMsg);
    });
}

function initApp(): void {
    try {
        const savedLang = localStorage.getItem('au_ajuda_lang') as LangCode | null;
        if (savedLang && I18N[savedLang]) {
            currentLang = savedLang;
        }
        const savedScale = Number(localStorage.getItem('au_ajuda_font_scale'));
        if (Number.isFinite(savedScale) && savedScale > 0) {
            fontScale = clampFont(savedScale);
        }
    } catch {
        // ignore storage errors
    }

    bindEvents();
    setupImageModal();
    applyFontScale();
    applyLanguage(currentLang, false);
    goTo('home');

    const sidebar = document.querySelector('.sidebar');
    const btnMobileMenu = document.getElementById('btn-mobile-menu');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    const setMenu = (open: boolean): void => {
        sidebar?.classList.toggle('open', open);
        sidebarOverlay?.classList.toggle('active', open);
        btnMobileMenu?.setAttribute('aria-expanded', String(open));
    };
    const toggleMenu = (): void => setMenu(!sidebar?.classList.contains('open'));

    btnMobileMenu?.addEventListener('click', () => {
        toggleMenu();
        // espera o menu ficar visível antes de mover o foco
        window.setTimeout(() => sidebar?.querySelector<HTMLElement>('.side-btn')?.focus(), 50);
    });
    sidebarOverlay?.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sidebar?.classList.contains('open')) {
            setMenu(false);
            btnMobileMenu?.focus();
        }
    });

    document.querySelectorAll('.side-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            if (window.innerWidth <= 768 && sidebar?.classList.contains('open')) {
                toggleMenu();
            }
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
