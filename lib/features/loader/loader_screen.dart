import 'dart:math';
import 'dart:ui';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../../controllers/app_controller.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';

class LoaderScreen extends StatefulWidget {
  const LoaderScreen({super.key});

  @override
  State<LoaderScreen> createState() => _LoaderScreenState();
}

class _LoaderScreenState extends State<LoaderScreen>
    with TickerProviderStateMixin {
  late final AnimationController _masterCtrl = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 5200),
  );

  static const _pGather = 0.22; // 0–22%  particles gather
  static const _pSymbol = 0.42; // 22–42% Ik Onkar appears
  static const _pCard   = 0.58; // 42–58% glass card forms
  static const _pText   = 0.82; // 58–82% text reveals

  late final Animation<double> _symbolOpacity = Tween<double>(begin: 0, end: 1)
      .animate(CurvedAnimation(
    parent: _masterCtrl,
    curve: const Interval(_pGather, _pSymbol, curve: Curves.easeOut),
  ));

  late final Animation<double> _symbolScale = Tween<double>(begin: 0.3, end: 1)
      .animate(CurvedAnimation(
    parent: _masterCtrl,
    curve: const Interval(_pGather, _pSymbol, curve: Curves.elasticOut),
  ));

  late final Animation<double> _cardOpacity = Tween<double>(begin: 0, end: 1)
      .animate(CurvedAnimation(
    parent: _masterCtrl,
    curve: const Interval(_pSymbol, _pCard, curve: Curves.easeOut),
  ));

  late final Animation<double> _cardScale = Tween<double>(begin: 0.7, end: 1)
      .animate(CurvedAnimation(
    parent: _masterCtrl,
    curve: const Interval(_pSymbol, _pCard, curve: Curves.easeOut),
  ));

  late final Animation<double> _text1 = Tween<double>(begin: 0, end: 1)
      .animate(CurvedAnimation(
    parent: _masterCtrl,
    curve: const Interval(_pCard, 0.65, curve: Curves.easeOut),
  ));

  late final Animation<double> _text2 = Tween<double>(begin: 0, end: 1)
      .animate(CurvedAnimation(
    parent: _masterCtrl,
    curve: const Interval(0.65, 0.73, curve: Curves.easeOut),
  ));

  late final Animation<double> _text3 = Tween<double>(begin: 0, end: 1)
      .animate(CurvedAnimation(
    parent: _masterCtrl,
    curve: const Interval(0.73, _pText, curve: Curves.easeOut),
  ));

  late final Animation<double> _exitOpacity = Tween<double>(begin: 1, end: 0)
      .animate(CurvedAnimation(
    parent: _masterCtrl,
    curve: const Interval(0.90, 1.0, curve: Curves.easeIn),
  ));

  late final Animation<double> _progress = Tween<double>(begin: 0, end: 1)
      .animate(_masterCtrl);

  final _rng = Random();
  late final List<_GatherParticle> _gatherParticles;

  @override
  void initState() {
    super.initState();
    _gatherParticles = List.generate(50, (_) => _GatherParticle(_rng));

    _masterCtrl.forward().then((_) {
      if (mounted) Get.find<AppController>().completeLoader();
    });
  }

  @override
  void dispose() {
    _masterCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final size = MediaQuery.of(context).size;

    return AnimatedBuilder(
      animation: _masterCtrl,
      builder: (ctx, _) {
        return Opacity(
          opacity: _exitOpacity.value.clamp(0.0, 1.0),
          child: Container(
            width: double.infinity,
            height: double.infinity,
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: [AppColors.bgPrimary, Color(0xFFF0E8D5), AppColors.bgPrimary],
              ),
            ),
            child: Stack(
              alignment: Alignment.center,
              children: [
                ..._buildOrbs(size),

                if (_masterCtrl.value < _pSymbol)
                  CustomPaint(
                    size: size,
                    painter: _GatherPainter(
                      _gatherParticles,
                      _masterCtrl.value / _pGather,
                      size,
                    ),
                  ),

                Opacity(
                  opacity: (_masterCtrl.value > _pGather
                      ? ((_masterCtrl.value - _pGather) / 0.1).clamp(0, 1.0)
                      : 0.0),
                  child: Container(
                    width: 220,
                    height: 220,
                    decoration: const BoxDecoration(
                      shape: BoxShape.circle,
                      gradient: AppColors.goldRadialGlow,
                    ),
                  ),
                ),

                Transform.scale(
                  scale: _cardScale.value,
                  child: Opacity(
                    opacity: _cardOpacity.value.clamp(0, 1),
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(28),
                      child: BackdropFilter(
                        filter: ImageFilter.blur(sigmaX: 20, sigmaY: 20),
                        child: Container(
                          width: (size.width * 0.85).clamp(300, 500),
                          padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 48),
                          decoration: BoxDecoration(
                            color: Colors.white.withValues(alpha: 0.82),
                            borderRadius: BorderRadius.circular(28),
                            border: Border.all(
                              color: AppColors.gold.withValues(alpha: 0.35),
                            ),
                            boxShadow: [
                              BoxShadow(
                                color: AppColors.gold.withValues(alpha: 0.18),
                                blurRadius: 50,
                                offset: const Offset(0, 16),
                              ),
                            ],
                          ),
                          child: Column(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Transform.scale(
                                scale: _symbolScale.value,
                                child: Opacity(
                                  opacity: _symbolOpacity.value.clamp(0, 1),
                                  child: ShaderMask(
                                    shaderCallback: (b) =>
                                        AppColors.goldGradient.createShader(b),
                                    child: Text('ੴ',
                                        style: TextStyle(
                                          fontFamily: 'NotoSerifGurmukhi',
                                          fontSize: 72,
                                          color: Colors.white,
                                        )),
                                  ),
                                ),
                              ),

                              const SizedBox(height: 12),
                              _goldLine(),
                              const SizedBox(height: 20),

                              _textLine('Two Hearts',  _text1.value),
                              const SizedBox(height: 4),
                              _textLine('One Soul',    _text2.value, large: true),
                              const SizedBox(height: 4),
                              _textLine('One Journey', _text3.value),

                              const SizedBox(height: 28),

                              _ProgressBar(progress: _progress.value),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ),
                ),

                IgnorePointer(
                  child: Transform.rotate(
                    angle: _masterCtrl.value * pi * 8,
                    child: Container(
                      width: 320,
                      height: 320,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        border: Border.all(
                          color: AppColors.gold.withValues(alpha: 0.12),
                          width: 1,
                        ),
                      ),
                      alignment: const Alignment(0, -1),
                      child: Container(
                        width: 8,
                        height: 8,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: AppColors.gold,
                          boxShadow: [
                            BoxShadow(
                              color: AppColors.gold.withValues(alpha: 0.6),
                              blurRadius: 8,
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _goldLine() => Container(
        height: 1,
        width: 80,
        decoration: BoxDecoration(
          gradient: LinearGradient(
            colors: [
              Colors.transparent,
              AppColors.gold.withValues(alpha: 0.7),
              Colors.transparent,
            ],
          ),
        ),
      );

  Widget _textLine(String text, double opacity, {bool large = false}) {
    return Opacity(
      opacity: opacity.clamp(0, 1),
      child: Transform.translate(
        offset: Offset(0, (1 - opacity) * 20),
        child: ShaderMask(
          shaderCallback: (b) => AppColors.goldGradient.createShader(b),
          child: Text(
            text,
            style: AppTextStyles.display(
              size: large ? 32 : 24,
              weight: large ? FontWeight.w400 : FontWeight.w300,
              color: Colors.white,
            ),
          ),
        ),
      ),
    );
  }

  List<Widget> _buildOrbs(Size s) => [
        for (final (pos, w, h, color) in [
          (Alignment.topLeft,     500.0, 500.0, AppColors.gold.withValues(alpha: 0.06)),
          (Alignment.bottomRight, 400.0, 400.0, AppColors.roseGold.withValues(alpha: 0.07)),
          (Alignment.topRight,    350.0, 350.0, AppColors.gold.withValues(alpha: 0.04)),
        ])
          Align(
            alignment: pos,
            child: Container(
              width: w,
              height: h,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: RadialGradient(colors: [color, Colors.transparent]),
              ),
            ),
          ),
      ];
}

class _ProgressBar extends StatelessWidget {
  const _ProgressBar({required this.progress});
  final double progress;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(4),
      child: Container(
        height: 2,
        width: 160,
        color: AppColors.gold.withValues(alpha: 0.12),
        child: FractionallySizedBox(
          widthFactor: progress,
          alignment: Alignment.centerLeft,
          child: Container(
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [AppColors.goldDark, AppColors.gold, AppColors.goldLight],
              ),
              boxShadow: [
                BoxShadow(
                  color: AppColors.gold.withValues(alpha: 0.6),
                  blurRadius: 6,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _GatherParticle {
  _GatherParticle(Random rng) {
    final angle  = rng.nextDouble() * 2 * pi;
    final radius = 0.25 + rng.nextDouble() * 0.35;
    startX = 0.5 + cos(angle) * radius;
    startY = 0.5 + sin(angle) * radius * 0.7;
    size   = rng.nextDouble() * 3 + 1;
    delay  = rng.nextDouble() * 0.5;
    color  = [
      AppColors.gold, AppColors.goldLight, AppColors.goldDark,
      AppColors.roseGold, AppColors.cream,
    ][rng.nextInt(5)];
  }

  late double startX, startY, size, delay;
  late Color color;
}

class _GatherPainter extends CustomPainter {
  const _GatherPainter(this.particles, this.progress, this.size);
  final List<_GatherParticle> particles;
  final double progress;
  final Size size;

  @override
  void paint(Canvas canvas, Size canvasSize) {
    for (final p in particles) {
      final t = ((progress - p.delay).clamp(0, 1)).toDouble();
      final x = lerpDouble(p.startX * canvasSize.width, canvasSize.width / 2, t * t)!;
      final y = lerpDouble(p.startY * canvasSize.height, canvasSize.height / 2, t * t)!;
      final opacity = t < 0.9 ? 0.6 + t * 0.3 : 1.0 - (t - 0.9) * 10;

      canvas.drawCircle(
        Offset(x, y),
        p.size * (1 - t * 0.8),
        Paint()
          ..color = p.color.withValues(alpha: opacity.clamp(0, 1))
          ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 2),
      );
    }
  }

  @override
  bool shouldRepaint(_GatherPainter old) => old.progress != progress;
}
