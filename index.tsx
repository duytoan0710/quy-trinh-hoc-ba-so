import React, { FC, useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// --- DATA Cấu trúc quy trình ---
const workflowData = {
  setup: {
    title: 'Bước 1: Đầu năm => Chuẩn bị hệ thống',
    icon: '1',
    description: 'Admin và Học vụ cấu hình hệ thống, phân quyền và các thiết lập cho năm học mới.',
    steps: [
      { 
        actor: 'ADMIN', 
        action: 'Đồng bộ dữ liệu gốc từ CSDL Ngành', 
        details: '',
        why: 'Dữ liệu gốc (Học sinh, Giáo viên) là cơ sở để có thể thực hiện quy trình học bạ số.',
        caution: [
          'Phải đăng nhập đúng tài khoản admin.',
          'Chỉ có thể điều chỉnh thông tin học sinh, giáo viên trên CSDL ngành.'
        ]
      },
      { 
        actor: 'ADMIN', 
        action: 'Phân quyền vận hành', 
        details: '',
        why: [
          'Việc phân quyền rõ ràng đảm bảo an toàn, bảo mật thông tin và giúp mỗi cá nhân chỉ tập trung vào đúng nhiệm vụ của mình.',
          'Các vai trò cần phân quyền: Viên chức quản lý, Học vụ, Văn thư.'
        ],
        caution: 'Phân quyền phải tuân thủ đúng quy định, tránh cấp quyền cao hơn mức cần thiết cho người dùng.'
      },
      { 
        actor: 'HỌC VỤ', 
        action: 'Cấu hình học bạ', 
        details: '',
        why: [
          'Thiết lập thông tin ngày ký là ngày nào?',
          'Tiêu đề ký là Hiệu trưởng hay P.Hiệu trưởng',
          'Hiệu trưởng hay P.Hiệu trưởng ký số KQHT'
        ]
      }
    ]
  },
  start_year: {
    title: 'Bước 2: Đầu năm => Khởi tạo và phát hành học bạ cho năm đầu cấp',
    icon: '2',
    description: 'Tạo lớp, xác nhận học sinh và khởi tạo học bạ cho năm học mới.',
    steps: [
       { 
         actor: 'GIÁO VIÊN CHỦ NHIỆM', 
         action: 'Xác nhận thông tin học sinh', 
         details: '',
         why: [
          "Giáo viên chủ nhiệm cần đảm bảo thông tin học sinh liên kết từ CSDL ngành đã chính xác.",
          "Phải xác nhận thì mới có thể khởi tạo học bạ"
         ],
         caution: [
          'Thêm/Sửa thông tin học sinh phải thực hiện trên CSDL ngành. Rồi mới liên kết về lại phần mềm học bạ số.',
          'Trên CSDL ngành cần chỉ định rõ ai là giáo viên chủ nhiệm => Thì phần mềm học bạ số mới tự động nhận diện được.'
         ]
       },
       { 
         actor: 'HỌC VỤ', 
         action: 'Khởi tạo học bạ cho năm đầu cấp', 
         details: '',
         why: 'Tạo ra "phôi" học bạ số, sẵn sàng để ghi nhận kết quả học tập trong suốt cấp học.',
         caution: [
            'Chỉ học sinh nào đã xác nhận dữ liệu hợp lệ thì mới khởi tạo được học bạ.',
            'Học bạ mới khởi tạo thì không có dữ liệu KQHT nhé. Nếu có là sai bản chất.'
         ]
       },
       { 
         actor: 'HIỆU TRƯỞNG', 
         action: 'Duyệt khởi tạo học bạ', 
         details: '',
         why: 'Học bạ được sử dụng cho cả CÂP HỌC. Vậy nên cần duyệt và phát hành năm đầu cấp. Làm cơ sở để cập nhật kết quả học tập vào cuối mỗi năm học.',
         caution: 'Chỉ có "Hiệu trưởng" mới được quyền ký số duyệt khởi tạo học bạ. Khác với ký số KQHT cuối năm (P.Hiệu trưởng có thể ký số cuối năm)'
       },
       { 
         actor: 'VĂN THƯ', 
         action: 'Đóng dấu ban hành', 
         details: '',
         why: 'Chữ ký số của nhà trường xác nhận học bạ đã được tạo lập và chính thức có hiệu lực cho cấp học. Sẵn sàng cho việc ghi nhận kết quả học tập vào cuối mỗi năm',
         caution: 'Chỉ đóng dấu sau khi có sự phê duyệt cuối cùng từ Hiệu trưởng.'
       }
    ]
  },
  mid_year: {
      title: 'Bước 3: Trong năm => Cập nhật KQHT vào Sổ ghi điểm',
      icon: '3',
      description: 'Cập nhật điểm số và kết quả học tập của học sinh định kỳ vào Sổ Ghi Điểm Điện Tử.',
      steps: [
        { 
          actor: 'GIÁO VIÊN BỘ MÔN', 
          action: 'Nhập điểm kiểm tra đánh giá thường xuyên, đánh giá định kỳ vào Sổ ghi điểm', 
          details: '',
          why: 'Ghi nhận kịp thời, minh bạch quá trình học tập của học sinh. Đây là cơ sở để tổng kết điểm cuối kỳ và cuối năm.',
          caution: 'Hiện tại, CSDL ngành không cho nhập điểm nữa => Vậy nên, nhà trường cần sử dụng thêm "Sổ ghi điểm" để có dữ liệu cho "Học bạ số"'
        },
        { 
          actor: 'GIÁO VIÊN CHỦ NHIỆM', 
          action: 'Giáo viên chủ nhiệm kiểm tra kết quả học tập của lớp => Cho kết quả rèn luyện => Và nhập nhận xét học bạ', 
          details: '',
          why: 'Tổng hợp quá trình học tập và rèn luyện của học sinh theo từng kỳ, là là cơ sở để đánh giá và có kế hoạch hỗ trợ kịp thời.',
          caution: 'Tất cả hoạt động này đều thực hiện trên Sổ Ghi Điểm. Kết quả chưa được đưa vào Học bạ chính thức ở bước này.'
        },
        { 
          actor: ['GIÁO VIÊN BỘ Môn', 'GIÁO VIÊN CHỦ NHIỆM'], 
          action: 'Kiểm tra và đối soát dữ liệu điểm => Thực hiện khóa sổ điểm theo từng học kỳ.', 
          details: '',
          why: 'Rà soát sớm để phát hiện các sai sót (thiếu điểm, sai cột điểm...) và yêu cầu giáo viên bổ sung, chỉnh sửa kịp thời.',
          caution: 'Phải nhớ kiểm tra kỹ dữ liệu => Khóa sổ điểm học kỳ 1, học kỳ 2, cuối năm => Nếu không khóa sổ điểm thì không thể cập nhật kết quả học tập vào học bạ'
        },
      ]
  },
  end_year: {
      title: 'Bước 4: Tổng Kết & Ký Số Học Bạ Cuối Năm',
      icon: '4',
      description: 'Tổng kết, khóa sổ, ký số và phát hành học bạ.',
      steps: [
        { 
          actor: 'GIÁO VIÊN CHỦ NHIỆM', 
          action: 'Cập nhật kết quả học tập vào học bạ => Kiểm tra lại một lần nữa => Thực hiện "Chốt học bạ" để sẵn sàng cho việc ký số', 
          details: '',
          why: 'Chuyển dữ liệu cuối cùng từ Sổ Ghi Điểm sang Học bạ. Đây là bước quan trọng để hoàn thiện hồ sơ học tập của học sinh.',
          caution: 'Giáo viên chủ nhiệm cần phải chốt học bạ thì mới có thể bắt đầu luồng ký số'
        },
        { 
          actor: ['GIÁO VIÊN BỘ MÔN', 'GIÁO VIÊN CHỦ NHIỆM', 'HIỆU TRƯỞNG / P.HIỆU TRƯỞNG', 'VĂN THƯ'], 
          action: 'Ký số học bạ', 
          details: 'Giáo viên bộ môn ký số\n↓\nGiáo viên chủ nhiệm ký số\n↓\nHiệu trưởng/P.Hiệu trưởng ký số\n↓\nVăn thư đóng dấu (Ký số bằng chữ ký số nhà trường)',
          why: 'Ký số có giá trị pháp lý tương đương chữ ký tay và con dấu, xác thực tính toàn vẹn và chính xác của học bạ.',
          caution: 'Chữ ký số phải còn hiệu lực và được cấp bởi đơn vị có thẩm quyền.'
        },
        { 
          actor: 'HỌC VỤ', 
          action: 'Phát hành học bạ chính thức', 
          details: 'Phát hành học bạ đã hoàn chỉnh cho học sinh để xem hoặc in ấn.',
          why: 'Công khai kết quả học tập cuối cùng cho phụ huynh và học sinh, hoàn tất quy trình của năm học.',
          caution: [
            'File XML là bắt buộc đối với học bạ số (Ký số cũng trên file này)',
            'File PDF hỗ trợ in ấn, gửi phụ huynh học sinh xem.'
          ]
        }
      ]
  }
};

const sidebarLabels: Record<string, React.ReactNode> = {
  setup: (
    <span>
      <strong style={{ color: 'red' }}>{'Đầu\u00A0năm'}</strong>
      {' => Chuẩn bị hệ thống'}
    </span>
  ),
  start_year: (
    <span>
        <strong style={{ color: 'red' }}>{'Đầu\u00A0năm'}</strong>
        {' => Khởi tạo và phát hành học bạ cho năm đầu cấp'}
    </span>
  ),
  mid_year: (
    <span>
      <strong style={{ color: 'red' }}>{'Trong\u00A0năm'}</strong>
      {' => Cập nhật KQHT vào '}
      <strong style={{ color: 'red' }}>{'Sổ\u00A0ghi\u00A0điểm'}</strong>
    </span>
  ),
  end_year: (
    <span>
        <strong style={{ color: 'red' }}>{'Cuối\u00A0năm'}</strong>
        {' => Chốt học bạ và ký số KQHT của năm đó'}
    </span>
  ),
};

// FIX: Corrected typo in Role type from 'HIỆU TRƯỞỞNG' to 'HIỆU TRƯỞNG'
type Role = 'ADMIN' | 'GIÁO VIÊN CHỦ NHIỆM' | 'HỌC VỤ' | 'GIÁO VIÊN BỘ MÔN' | 'VĂN THƯ' | 'HIỆU TRƯỞNG' | 'HIỆU TRƯỞNG / P.HIỆU TRƯỞNG';
const roleColors: Record<Role, string> = {
    'ADMIN': 'var(--role-admin-bg)',
    'GIÁO VIÊN CHỦ NHIỆM': 'var(--role-gvcn-bg)',
    'HIỆU TRƯỞNG': 'var(--role-bgh-bg)',
    'HIỆU TRƯỞNG / P.HIỆU TRƯỞNG': 'var(--role-bgh-bg)',
    'HỌC VỤ': 'var(--role-hocvu-bg)',
    'GIÁO VIÊN BỘ MÔN': 'var(--role-gvbm-bg)',
    'VĂN THƯ': 'var(--role-vanthu-bg)',
};
const roleTextColors: Record<Role, string> = {
    'ADMIN': 'var(--role-admin-text)',
    'GIÁO VIÊN CHỦ NHIỆM': 'var(--role-gvcn-text)',
    'HIỆU TRƯỞNG': 'var(--role-bgh-text)',
    'HIỆU TRƯỞNG / P.HIỆU TRƯỞNG': 'var(--role-bgh-text)',
    'HỌC VỤ': 'var(--role-hocvu-text)',
    'GIÁO VIÊN BỘ MÔN': 'var(--role-gvbm-text)',
    'VĂN THƯ': 'var(--role-vanthu-text)',
};

// --- COMPONENTS ---
const ArrowConnector: FC<{ type: 'step' | 'stage' }> = ({ type }) => {
    const className = type === 'stage' ? 'stage-connector' : 'step-connector';
    return <div className={className} style={type === 'stage' ? styles.stageConnector : styles.stepConnector}></div>;
};

const App: FC = () => {
    const [activeStageKey, setActiveStageKey] = useState<string>(Object.keys(workflowData)[0]);
    const stageRefs = useRef<Record<string, HTMLElement | null>>({});
    const sidebarRef = useRef<HTMLDivElement>(null);
    const indicatorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveStageKey(entry.target.id);
                    }
                });
            },
            { rootMargin: '-25% 0px -75% 0px' } 
        );

        Object.keys(workflowData).forEach(key => {
            const el = stageRefs.current[key];
            if (el) observer.observe(el);
        });

        return () => {
            Object.keys(workflowData).forEach(key => {
                const el = stageRefs.current[key];
                if (el) observer.unobserve(el);
            });
        };
    }, []);
    
    useEffect(() => {
        if (sidebarRef.current && indicatorRef.current) {
            const activeButton = sidebarRef.current.querySelector(`[data-key="${activeStageKey}"]`) as HTMLElement;
            if (activeButton) {
                 const top = activeButton.offsetTop + (activeButton.offsetHeight / 2) - (indicatorRef.current.offsetHeight / 2);
                 indicatorRef.current.style.transform = `translateY(${top}px)`;
            }
        }
    }, [activeStageKey]);

    const handleSidebarClick = (key: string) => {
        stageRefs.current[key]?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };

    return (
        <div style={styles.appContainer}>
            <header style={styles.header}>
                <h1 style={styles.mainTitle}>Quy Trình Quản Lý Học Bạ Số</h1>
                <p style={styles.subTitle}>Sơ đồ quy trình nghiệp vụ chi tiết</p>
            </header>
            
            <div style={styles.mainLayout}>
                 <aside style={styles.sidebarContainer} ref={sidebarRef}>
                    <div style={styles.indicator} ref={indicatorRef}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14.43 5.93L20.5 12L14.43 18.07" stroke="var(--primary-color)" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M3.5 12H20.33" stroke="var(--primary-color)" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <nav>
                        {Object.entries(workflowData).map(([key, stage]) => (
                            <button
                                key={key}
                                data-key={key}
                                onClick={() => handleSidebarClick(key)}
                                style={{
                                    ...styles.sidebarLink,
                                    ...(activeStageKey === key ? styles.sidebarLinkActive : {})
                                }}
                                aria-current={activeStageKey === key ? 'true' : 'false'}
                            >
                                <span style={styles.sidebarIcon}>{stage.icon}</span>
                                {sidebarLabels[key]}
                            </button>
                        ))}
                    </nav>
                </aside>
                <main style={styles.mainContent}>
                    {Object.entries(workflowData).map(([key, stage], stageIndex) => (
                        <React.Fragment key={stage.title}>
                            <section 
                                id={key}
                                ref={el => stageRefs.current[key] = el}
                                style={styles.stageSection}
                            >
                                <header style={styles.stageHeader}>
                                    <div style={styles.stageIcon}>{stage.icon}</div>
                                    <div>
                                        <h2 style={styles.stageTitle}>{stage.title}</h2>
                                    </div>
                                </header>
                                <div style={styles.stepsWrapper}>
                                    {stage.steps.map((step, stepIndex) => (
                                        <React.Fragment key={`${stage.title}-${step.action}`}>
                                            <div style={styles.stepRow}>
                                                <div style={styles.stepInfo}>
                                                    <h4 style={styles.stepAction}>{`${stageIndex + 1}.${stepIndex + 1}. ${step.action}`}</h4>
                                                    <p style={styles.stepDetails}>{step.details}</p>
                                                </div>
                                                <div style={styles.stepExplanation}>
                                                    <div style={styles.roleContainer}>
                                                        <span style={styles.roleLabel}>NGƯỜI THỰC HIỆN:</span>
                                                        <div style={styles.tagsWrapper}>
                                                            {Array.isArray(step.actor) ? (
                                                                step.actor.map((actor, index) => (
                                                                    <div
                                                                        key={index}
                                                                        style={{
                                                                            ...styles.roleTag,
                                                                            backgroundColor: roleColors[actor as Role],
                                                                            color: roleTextColors[actor as Role],
                                                                        }}
                                                                    >
                                                                        {actor}
                                                                    </div>
                                                                ))
                                                            ) : (
                                                                <div
                                                                    style={{
                                                                        ...styles.roleTag,
                                                                        backgroundColor: roleColors[step.actor as Role],
                                                                        color: roleTextColors[step.actor as Role],
                                                                    }}
                                                                >
                                                                    {step.actor}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div style={styles.noteContainer}>
                                                        {step.why && (
                                                            <div style={{...styles.noteBase, ...styles.stepWhyNote}}>
                                                                <span style={styles.noteTitle}>Tại sao cần:</span>
                                                                {Array.isArray(step.why) ? (
                                                                    <ol style={{ margin: 0, paddingLeft: '1.5rem' }}>
                                                                        {step.why.map((item, index) => <li key={index}>{item}</li>)}
                                                                    </ol>
                                                                ) : (
                                                                    step.why
                                                                )}
                                                            </div>
                                                        )}
                                                        {step.caution && (
                                                            <div style={{...styles.noteBase, ...styles.stepCautionNote}}>
                                                                <span style={styles.noteTitle}>Cần lưu ý:</span>
                                                                {Array.isArray(step.caution) ? (
                                                                    <ol style={{ margin: 0, paddingLeft: '1.5rem' }}>
                                                                        {step.caution.map((item, index) => <li key={index}>{item}</li>)}
                                                                    </ol>
                                                                ) : (
                                                                    step.caution
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            { (stepIndex < stage.steps.length - 1) && <ArrowConnector type="step" /> }
                                        </React.Fragment>
                                    ))}
                                </div>
                            </section>
                            { stageIndex < Object.keys(workflowData).length - 1 && <ArrowConnector type="stage" /> }
                        </React.Fragment>
                    ))}
                    <div style={styles.endBlock}>Hoàn Thành Quy Trình</div>
                </main>
            </div>
        </div>
    );
};

// --- STYLES ---
const styles: { [key: string]: React.CSSProperties } = {
    appContainer: {
        width: '100%',
        maxWidth: '1200px',
    },
    header: {
        textAlign: 'center',
        marginBottom: '3rem',
        width: '100%',
    },
    mainTitle: {
        fontSize: '2.5rem',
        color: 'var(--heading-color)',
        marginBottom: '0.5rem',
    },
    subTitle: {
        fontSize: '1.2rem',
        color: 'var(--text-color)',
    },
    mainLayout: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '3rem',
        width: '100%',
    },
    sidebarContainer: {
        width: '280px',
        flexShrink: 0,
        position: 'sticky',
        top: '2rem',
        backgroundColor: 'var(--card-bg-color)',
        borderRadius: '16px',
        border: '1px solid var(--border-color)',
        boxShadow: '0 2px 8px var(--shadow-color)',
        padding: '1rem',
        boxSizing: 'border-box'
    },
    indicator: {
        position: 'absolute',
        left: '100%',
        marginLeft: '0.5rem',
        top: 0,
        transition: 'transform 0.3s ease-in-out',
        width: '24px',
        height: '24px',
    },
    sidebarLink: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        width: '100%',
        padding: '1rem',
        marginBottom: '0.5rem',
        border: 'none',
        borderRadius: '8px',
        textAlign: 'left',
        fontSize: '0.95rem',
        fontWeight: 500,
        color: 'var(--text-color)',
        backgroundColor: 'transparent',
        cursor: 'pointer',
        transition: 'background-color 0.2s, color 0.2s',
        boxSizing: 'border-box',
    },
    sidebarLinkActive: {
        backgroundColor: 'var(--role-bgh-bg)',
        color: 'var(--primary-color)',
        fontWeight: 700,
    },
    sidebarIcon: {
        fontSize: '2.5rem',
        fontWeight: 700,
        color: 'var(--heading-color)',
        minWidth: '40px',
        textAlign: 'center',
        lineHeight: '1',
    },
    mainContent: {
        flex: 1,
        minWidth: 0,
    },
    stageSection: {
        backgroundColor: 'var(--card-bg-color)',
        borderRadius: '16px',
        padding: '2rem',
        width: '100%',
        boxShadow: '0 4px 12px var(--shadow-color)',
        border: '1px solid var(--border-color)',
        boxSizing: 'border-box',
    },
    stageHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '1.5rem',
        marginBottom: '2rem',
    },
    stageIcon: {
        fontSize: '2.5rem',
        fontWeight: 700,
        color: 'var(--primary-color)',
        backgroundColor: 'var(--role-bgh-bg)',
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    stageTitle: {
        fontSize: '1.8rem',
        color: 'var(--primary-color)',
        margin: '0',
    },
    stageDescription: {
        fontSize: '1rem',
        color: 'var(--text-color)',
        margin: 0,
    },
    stepsWrapper: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    stepRow: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '2rem',
        width: '100%',
        padding: '1rem 0',
    },
    stepInfo: {
        flex: '1 1 50%',
        paddingTop: '0.5rem',
    },
    stepExplanation: {
        flex: '1 1 50%',
        backgroundColor: 'var(--background-color)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '1.5rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    },
    roleContainer: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.5rem',
        marginBottom: '1rem',
        flexWrap: 'wrap',
    },
    roleLabel: {
        fontWeight: '500',
        fontSize: '0.9rem',
        color: 'var(--text-color)',
        paddingTop: '0.35rem',
        whiteSpace: 'nowrap',
    },
    tagsWrapper: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        flex: 1,
    },
    roleTag: {
        display: 'inline-block',
        padding: '0.35rem 1rem',
        borderRadius: '16px',
        fontSize: '0.8rem',
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    stepAction: {
        fontSize: '1.25rem',
        color: 'var(--heading-color)',
        margin: '0 0 0.5rem 0',
        fontWeight: 700,
    },
    stepDetails: {
        fontSize: '0.95rem',
        margin: 0,
        color: '#555',
        lineHeight: 1.5,
        whiteSpace: 'pre-line',
    },
    noteContainer: {
        marginTop: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
    },
    noteBase: {
        fontSize: '0.85rem',
        padding: '0.75rem 1rem',
        borderRadius: '8px',
        textAlign: 'left',
        borderLeft: '4px solid',
    },
    stepWhyNote: {
        backgroundColor: 'var(--role-bgh-bg)',
        borderColor: 'var(--primary-color)',
        color: 'var(--role-bgh-text)',
    },
    stepCautionNote: {
        backgroundColor: 'var(--role-hocvu-bg)',
        borderColor: '#f59e0b',
        color: 'var(--role-hocvu-text)',
    },
    noteTitle: {
        fontWeight: 700,
        display: 'block',
        marginBottom: '0.25rem'
    },
    stepConnector: {
        height: '50px',
        width: '2px',
        backgroundColor: 'var(--secondary-color)',
        position: 'relative',
        margin: '0.5rem 0',
    },
    stageConnector: {
        height: '80px',
        width: '3px',
        backgroundColor: 'var(--primary-color)',
        position: 'relative',
        margin: '1rem 0',
        background: 'linear-gradient(to bottom, var(--secondary-color), var(--primary-color))'
    },
    endBlock: {
        marginTop: '2rem',
        padding: '1rem 2rem',
        backgroundColor: 'var(--role-gvcn-bg)',
        color: 'var(--role-gvcn-text)',
        borderRadius: '12px',
        fontWeight: 700,
        fontSize: '1.1rem',
        border: '1px solid var(--role-gvcn-text)'
    }
};

// Add arrowheads using pseudo-elements
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
    .step-connector::after, .stage-connector::after {
        content: '';
        position: absolute;
        bottom: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
    }
    .step-connector::after {
      border-top: 12px solid var(--secondary-color);
    }
    .stage-connector::after {
       border-top: 15px solid var(--primary-color);
       border-left-width: 10px;
       border-right-width: 10px;
       bottom: -15px;
    }
    button:hover {
        background-color: #f0f0f0;
    }
`;
document.head.appendChild(styleSheet);


const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);