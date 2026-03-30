export type Locale = "vi" | "en";

export type TranslationKey =
  | "hero.title"
  | "hero.description"
  | "login.button"
  | "footer.copyright"
  | "error.loginFailed"
  | "nav.aboutSaa"
  | "nav.awardsInformation"
  | "nav.sunKudos"
  | "nav.tieuChuanChung"
  | "countdown.commingSoon"
  | "countdown.days"
  | "countdown.hours"
  | "countdown.minutes"
  | "event.time"
  | "event.location"
  | "event.livestream"
  | "event.dateValue"
  | "event.locationValue"
  | "cta.aboutAwards"
  | "cta.aboutKudos"
  | "awards.caption"
  | "awards.title"
  | "awards.detail"
  | "kudos.label"
  | "kudos.subtitle"
  | "kudos.title"
  | "kudos.description"
  | "kudos.detail"
  | "widget.quickActions"
  | "header.notifications"
  | "header.profile"
  | "header.signOut"
  | "header.adminDashboard"
  | "awards.pageTitle"
  | "awards.quantityLabel"
  | "awards.valueLabel"
  | "awards.orSeparator"
  | "awards.emptyState"
  | "awards.errorMessage"
  | "kudosPage.heroTitle"
  | "kudosPage.heroLogo"
  | "kudosPage.inputGhiNhan"
  | "kudosPage.inputTimKiem"
  | "kudosPage.highlightSubtitle"
  | "kudosPage.highlightTitle"
  | "kudosPage.filterHashtag"
  | "kudosPage.filterDepartment"
  | "kudosPage.spotlightTitle"
  | "kudosPage.allKudosTitle"
  | "kudosPage.copyLink"
  | "kudosPage.viewDetail"
  | "kudosPage.copyLinkSuccess"
  | "kudosPage.statsKudosReceived"
  | "kudosPage.statsKudosSent"
  | "kudosPage.statsHeartsReceived"
  | "kudosPage.statsSecretBoxOpened"
  | "kudosPage.statsSecretBoxRemaining"
  | "kudosPage.openSecretBox"
  | "kudosPage.sunnerListTitle"
  | "kudosPage.emptyFeed"
  | "kudosPage.errorLoadPage"
  | "kudosPage.errorRetry"
  | "kudosPage.loadingMore"
  | "kudosPage.sendKudos"
  | "kudosPage.sendKudosSuccess"
  | "kudosPage.recipientLabel"
  | "kudosPage.messageLabel"
  | "kudosPage.hashtagsLabel"
  | "kudosPage.imagesLabel"
  | "kudosPage.categoryLabel"
  | "kudosPage.submitKudos"
  | "kudosPage.cancelKudos"
  | "kudosPage.selfKudosError"
  | "kudosPage.paginationOf"
  | "kudosPage.heartAriaLabel"
  | "kudosPage.composeTitle"
  | "kudosPage.titleLabel"
  | "kudosPage.titlePlaceholder"
  | "kudosPage.titleHelper"
  | "kudosPage.contentPlaceholder"
  | "kudosPage.contentHint"
  | "kudosPage.anonymousLabel"
  | "kudosPage.communityStandards"
  | "kudosPage.searchPlaceholder"
  | "kudosPage.noResults"
  | "kudosPage.hashtagMax"
  | "kudosPage.imageMax"
  | "kudosPage.submitting"
  | "kudosPage.errorRequired"
  | "kudosPage.errorTitleRequired"
  | "kudosPage.errorContentRequired"
  | "kudosPage.errorHashtagRequired"
  | "kudosPage.errorSubmitFailed"
  | "kudosPage.errorUploadFailed";

type Translations = Record<TranslationKey, string>;

const vi: Translations = {
  "hero.title":
    "Bắt đầu hành trình của bạn cùng SAA 2025.\nĐăng nhập để khám phá!",
  "hero.description":
    "Bắt đầu hành trình của bạn cùng SAA 2025. Đăng nhập để khám phá!",
  "login.button": "LOGIN With Google",
  "footer.copyright": "Bản quyền thuộc về Sun* © 2025",
  "error.loginFailed": "Đăng nhập thất bại. Vui lòng thử lại.",
  "nav.aboutSaa": "About SAA 2025",
  "nav.awardsInformation": "Awards Information",
  "nav.sunKudos": "Sun* Kudos",
  "nav.tieuChuanChung": "Tiêu chuẩn chung",
  "countdown.commingSoon": "Comming soon",
  "countdown.days": "DAYS",
  "countdown.hours": "HOURS",
  "countdown.minutes": "MINUTES",
  "event.time": "Thời gian:",
  "event.location": "Địa điểm:",
  "event.livestream": "Tường thuật trực tiếp qua sóng Livestream",
  "event.dateValue": "26/12/2025",
  "event.locationValue": "Âu Cơ Art Center",
  "cta.aboutAwards": "ABOUT AWARDS",
  "cta.aboutKudos": "ABOUT KUDOS",
  "awards.caption": "Sun* annual awards 2025",
  "awards.title": "Hệ thống giải thưởng",
  "awards.detail": "Chi tiết",
  "kudos.label": "Phong trào ghi nhận",
  "kudos.subtitle": "ĐIỂM MỚI CỦA SAA 2025",
  "kudos.title": "Sun* Kudos",
  "kudos.description":
    "Sun* Kudos là chương trình ghi nhận đóng góp của mỗi cá nhân, giúp lan tỏa tinh thần gắn kết và trân trọng lẫn nhau trong cộng đồng Sun*.",
  "kudos.detail": "Chi tiết",
  "widget.quickActions": "Quick actions",
  "header.notifications": "Notifications",
  "header.profile": "Profile",
  "header.signOut": "Sign out",
  "header.adminDashboard": "Admin Dashboard",
  "awards.pageTitle": "Hệ thống giải thưởng SAA 2025",
  "awards.quantityLabel": "Số lượng giải thưởng:",
  "awards.valueLabel": "Giá trị giải thưởng:",
  "awards.orSeparator": "Hoặc",
  "awards.emptyState": "Chưa có thông tin giải thưởng",
  "awards.errorMessage": "Không thể tải thông tin giải thưởng",
  "kudosPage.heroTitle": "Hệ thống ghi nhận và cảm ơn",
  "kudosPage.heroLogo": "KUDOS",
  "kudosPage.inputGhiNhan":
    "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?",
  "kudosPage.inputTimKiem": "Tìm kiếm profile Sunner",
  "kudosPage.highlightSubtitle": "Sun* Annual Awards 2025",
  "kudosPage.highlightTitle": "HIGHLIGHT KUDOS",
  "kudosPage.filterHashtag": "Hashtag",
  "kudosPage.filterDepartment": "Phòng ban",
  "kudosPage.spotlightTitle": "SPOTLIGHT BOARD",
  "kudosPage.allKudosTitle": "ALL KUDOS",
  "kudosPage.copyLink": "Copy Link",
  "kudosPage.viewDetail": "Xem chi tiết",
  "kudosPage.copyLinkSuccess": "Link copied -- ready to share!",
  "kudosPage.statsKudosReceived": "Số Kudos bạn nhận được:",
  "kudosPage.statsKudosSent": "Số Kudos bạn đã gửi:",
  "kudosPage.statsHeartsReceived": "Số tim bạn nhận được:",
  "kudosPage.statsSecretBoxOpened": "Số Secret Box bạn đã mở:",
  "kudosPage.statsSecretBoxRemaining": "Số Secret Box chưa mở:",
  "kudosPage.openSecretBox": "Mở Secret Box",
  "kudosPage.sunnerListTitle": "10 SUNNER NHẬN QUÀ MỚI NHẤT",
  "kudosPage.emptyFeed":
    "Chưa có kudos nào -- hãy là người đầu tiên gửi lời cảm ơn!",
  "kudosPage.errorLoadPage": "Không thể tải trang Kudos",
  "kudosPage.errorRetry": "Thử lại",
  "kudosPage.loadingMore": "Đang tải thêm...",
  "kudosPage.sendKudos": "Gửi Kudos",
  "kudosPage.sendKudosSuccess": "Kudos đã được gửi thành công!",
  "kudosPage.recipientLabel": "Người nhận",
  "kudosPage.messageLabel": "Lời nhắn",
  "kudosPage.hashtagsLabel": "Hashtags",
  "kudosPage.imagesLabel": "Hình ảnh",
  "kudosPage.categoryLabel": "Danh mục",
  "kudosPage.submitKudos": "Gửi",
  "kudosPage.cancelKudos": "Hủy",
  "kudosPage.selfKudosError": "Bạn không thể gửi kudos cho chính mình",
  "kudosPage.paginationOf": "/",
  "kudosPage.heartAriaLabel": "Thả tim cho kudos này",
  "kudosPage.composeTitle": "Gửi lời cám ơn và ghi nhận đến đồng đội",
  "kudosPage.titleLabel": "Danh hiệu",
  "kudosPage.titlePlaceholder": "Dành tặng một danh hiệu cho đồng đội",
  "kudosPage.titleHelper":
    "Ví dụ: Người truyền động lực cho tôi.\nDanh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn.",
  "kudosPage.contentPlaceholder":
    "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!",
  "kudosPage.contentHint":
    'Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác',
  "kudosPage.anonymousLabel": "Gửi lời cám ơn và ghi nhận ẩn danh",
  "kudosPage.communityStandards": "Tiêu chuẩn cộng đồng",
  "kudosPage.searchPlaceholder": "Tìm kiếm",
  "kudosPage.noResults": "Không tìm thấy kết quả",
  "kudosPage.hashtagMax": "Tối đa 5",
  "kudosPage.imageMax": "Tối đa 5",
  "kudosPage.submitting": "Đang gửi...",
  "kudosPage.errorRequired": "Trường bắt buộc",
  "kudosPage.errorTitleRequired": "Vui lòng nhập danh hiệu",
  "kudosPage.errorContentRequired": "Vui lòng nhập nội dung",
  "kudosPage.errorHashtagRequired": "Vui lòng chọn ít nhất 1 hashtag",
  "kudosPage.errorSubmitFailed": "Gửi kudos thất bại. Vui lòng thử lại.",
  "kudosPage.errorUploadFailed": "Tải ảnh thất bại. Vui lòng thử lại.",
};

const en: Translations = {
  "hero.title": "Start your journey with SAA 2025.\nLogin to explore!",
  "hero.description": "Start your journey with SAA 2025. Login to explore!",
  "login.button": "LOGIN With Google",
  "footer.copyright": "Copyright © Sun* 2025",
  "error.loginFailed": "Login failed. Please try again.",
  "nav.aboutSaa": "About SAA 2025",
  "nav.awardsInformation": "Awards Information",
  "nav.sunKudos": "Sun* Kudos",
  "nav.tieuChuanChung": "General Standards",
  "countdown.commingSoon": "Comming soon",
  "countdown.days": "DAYS",
  "countdown.hours": "HOURS",
  "countdown.minutes": "MINUTES",
  "event.time": "Time:",
  "event.location": "Venue:",
  "event.livestream": "Live streaming available",
  "event.dateValue": "26/12/2025",
  "event.locationValue": "Âu Cơ Art Center",
  "cta.aboutAwards": "ABOUT AWARDS",
  "cta.aboutKudos": "ABOUT KUDOS",
  "awards.caption": "Sun* annual awards 2025",
  "awards.title": "Award System",
  "awards.detail": "Details",
  "kudos.label": "Recognition Movement",
  "kudos.subtitle": "NEW IN SAA 2025",
  "kudos.title": "Sun* Kudos",
  "kudos.description":
    "Sun* Kudos is a recognition program that celebrates individual contributions, spreading the spirit of connection and appreciation within the Sun* community.",
  "kudos.detail": "Details",
  "widget.quickActions": "Quick actions",
  "header.notifications": "Notifications",
  "header.profile": "Profile",
  "header.signOut": "Sign out",
  "header.adminDashboard": "Admin Dashboard",
  "awards.pageTitle": "SAA 2025 Award System",
  "awards.quantityLabel": "Number of awards:",
  "awards.valueLabel": "Award value:",
  "awards.orSeparator": "Or",
  "awards.emptyState": "No award information available",
  "awards.errorMessage": "Unable to load award information",
  "kudosPage.heroTitle": "Recognition and appreciation system",
  "kudosPage.heroLogo": "KUDOS",
  "kudosPage.inputGhiNhan":
    "Who would you like to send appreciation to today?",
  "kudosPage.inputTimKiem": "Search Sunner profile",
  "kudosPage.highlightSubtitle": "Sun* Annual Awards 2025",
  "kudosPage.highlightTitle": "HIGHLIGHT KUDOS",
  "kudosPage.filterHashtag": "Hashtag",
  "kudosPage.filterDepartment": "Department",
  "kudosPage.spotlightTitle": "SPOTLIGHT BOARD",
  "kudosPage.allKudosTitle": "ALL KUDOS",
  "kudosPage.copyLink": "Copy Link",
  "kudosPage.viewDetail": "View details",
  "kudosPage.copyLinkSuccess": "Link copied -- ready to share!",
  "kudosPage.statsKudosReceived": "Kudos received:",
  "kudosPage.statsKudosSent": "Kudos sent:",
  "kudosPage.statsHeartsReceived": "Hearts received:",
  "kudosPage.statsSecretBoxOpened": "Secret Boxes opened:",
  "kudosPage.statsSecretBoxRemaining": "Secret Boxes remaining:",
  "kudosPage.openSecretBox": "Open Secret Box",
  "kudosPage.sunnerListTitle": "10 LATEST GIFT RECIPIENTS",
  "kudosPage.emptyFeed":
    "No kudos yet -- be the first to send one!",
  "kudosPage.errorLoadPage": "Unable to load Kudos page",
  "kudosPage.errorRetry": "Retry",
  "kudosPage.loadingMore": "Loading more...",
  "kudosPage.sendKudos": "Send Kudos",
  "kudosPage.sendKudosSuccess": "Kudos sent successfully!",
  "kudosPage.recipientLabel": "Recipient",
  "kudosPage.messageLabel": "Message",
  "kudosPage.hashtagsLabel": "Hashtags",
  "kudosPage.imagesLabel": "Images",
  "kudosPage.categoryLabel": "Category",
  "kudosPage.submitKudos": "Submit",
  "kudosPage.cancelKudos": "Cancel",
  "kudosPage.selfKudosError": "You cannot send kudos to yourself",
  "kudosPage.paginationOf": "/",
  "kudosPage.heartAriaLabel": "Heart this kudos",
  "kudosPage.composeTitle": "Send appreciation and recognition to your teammate",
  "kudosPage.titleLabel": "Title",
  "kudosPage.titlePlaceholder": "Give a title to your teammate",
  "kudosPage.titleHelper":
    "Example: The person who motivates me.\nThe title will be displayed as your Kudos heading.",
  "kudosPage.contentPlaceholder":
    "Write your appreciation and recognition for your teammate here!",
  "kudosPage.contentHint":
    'You can use "@ + name" to mention other colleagues',
  "kudosPage.anonymousLabel": "Send appreciation and recognition anonymously",
  "kudosPage.communityStandards": "Community standards",
  "kudosPage.searchPlaceholder": "Search",
  "kudosPage.noResults": "No results found",
  "kudosPage.hashtagMax": "Max 5",
  "kudosPage.imageMax": "Max 5",
  "kudosPage.submitting": "Submitting...",
  "kudosPage.errorRequired": "Required field",
  "kudosPage.errorTitleRequired": "Please enter a title",
  "kudosPage.errorContentRequired": "Please enter content",
  "kudosPage.errorHashtagRequired": "Please select at least 1 hashtag",
  "kudosPage.errorSubmitFailed": "Failed to send kudos. Please try again.",
  "kudosPage.errorUploadFailed": "Image upload failed. Please try again.",
};

const translations: Record<Locale, Translations> = { vi, en };

export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}
