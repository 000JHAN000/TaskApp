#import <React/RCTViewManager.h>
#import \"AvatarView.h\"

@interface AvatarViewManager : RCTViewManager
@end

@implementation AvatarViewManager

RCT_EXPORT_MODULE(AvatarView)

RCT_EXPORT_VIEW_PROPERTY(name, NSString)

- (UIView *)view
{
  return [[AvatarView alloc] init];
}

@end

